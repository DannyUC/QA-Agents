
import os
import json
import random
from datetime import date, timedelta
from openai import OpenAI

from dotenv import load_dotenv

load_dotenv()

# ---------- Config ----------
TESTS_DIR = "playwright_tests"
if not os.path.exists(TESTS_DIR):
    os.makedirs(TESTS_DIR)

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
if not OPENAI_API_KEY:
    raise Exception("OPENAI_API_KEY not set in environment.")

client = OpenAI(api_key=OPENAI_API_KEY)

# ---------- Load parsed API ----------
with open("parsed_api.json", "r", encoding="utf-8") as f:
    endpoints = json.load(f)

# ---------- Helper functions ----------
def generate_random_dob():
    today = date.today()
    min_age = 18
    max_age = 75
    start = today - timedelta(days=365*max_age)
    end = today - timedelta(days=365*min_age)
    delta = end - start
    random_days = random.randint(0, delta.days)
    dob = start + timedelta(days=random_days)
    return dob.isoformat()

def generate_valid_password(length=12):
    import string
    letters = string.ascii_letters
    numbers = string.digits
    symbols = "!@#$%^&*()"
    password = ''.join(random.choices(letters, k=length-2))
    password += random.choice(numbers)
    password += random.choice(symbols)
    password = ''.join(random.sample(password, len(password)))  # shuffle
    return password

def generate_value_with_openai(prop_name, prop_schema):
    """Folosește OpenAI să genereze valori diferite, concise și valide"""
    prompt = f"""
You are a senior QA tester. Generate a single valid value for the field '{prop_name}' according to its JSON schema: {json.dumps(prop_schema)}. 
Be concise, precise, suitable for automated API tests. Do not add explanations. 
"""
    try:
        response = client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[{"role":"user","content":prompt}],
            temperature=0.7,
            max_tokens=50
        )
        value = response.choices[0].message.content.strip()
        t = prop_schema.get("type", "string")
        if t == "integer":
            return int(value)
        elif t == "number":
            return float(value)
        elif t == "boolean":
            return value.lower() in ["true","1","yes"]
        else:
            return value
    except Exception:
        return prop_schema.get("example", "test")

def generate_valid_value(prop):
    t = prop.get("type", "string")
    fmt = prop.get("format", None)

    if t == "string":
        if fmt == "email":
            return generate_value_with_openai("email", prop) or f"user{random.randint(1,9999)}@example.com"
        elif fmt == "password":
            return generate_valid_password()
        elif fmt == "date":
            return generate_random_dob()
        else:
            max_len = prop.get("maxLength", 10)
            val = generate_value_with_openai(prop.get("title","string"), prop)
            return val[:max_len] if val else "test"
    elif t == "integer":
        minimum = prop.get("minimum", 0)
        maximum = prop.get("maximum", 100)
        return random.randint(minimum, maximum)
    elif t == "number":
        minimum = prop.get("minimum", 0)
        maximum = prop.get("maximum", 100)
        return round(random.uniform(minimum, maximum), 2)
    elif t == "boolean":
        return random.choice([True, False])
    elif t == "array":
        items = prop.get("items", {"type":"string"})
        return [generate_valid_value(items)]
    elif t == "object":
        return generate_minimal_body(prop)
    return "test"

def generate_invalid_values(prop):
    invalids = []
    t = prop.get("type","string")
    fmt = prop.get("format",None)
    if t=="string":
        max_len = prop.get("maxLength",10)
        invalids.append("A"*(max_len+5))
        if fmt=="email":
            invalids.append("not-an-email")
        if fmt=="password":
            invalids.append("nopass")
    elif t=="integer":
        minimum = prop.get("minimum",0)
        invalids.append(minimum-1)
    elif t=="number":
        minimum = prop.get("minimum",0)
        invalids.append(minimum-1.0)
    elif t=="boolean":
        invalids.append("not-an-object")
    elif t=="array":
        invalids.append("not-an-array")
    elif t=="object":
        invalids.append("not-an-object")
    return invalids

def generate_minimal_body(schema):
    if "properties" not in schema:
        return {}
    body = {}
    for key, prop in schema["properties"].items():
        body[key] = generate_valid_value(prop)
    return body

def generate_request_data(endpoint):
    if "requestBody" in endpoint and endpoint["requestBody"]:
        return generate_minimal_body(endpoint["requestBody"])
    elif "parameters" in endpoint:
        params = {}
        for p in endpoint["parameters"]:
            if p.get("in")=="query":
                params[p["name"]] = p.get("example", "test")
        return params
    else:
        return None

# ---------- Generate Playwright tests ----------
def generate_tests(endpoint):
    path = endpoint["path"]
    method = endpoint["method"].lower()
    filename = path.strip("/").replace("/","_") or "root"

    ts_code = "import { test, expect, request } from '@playwright/test';\n\n"
    ts_code += f"test.describe('{method.upper()} {path}', () => {{\n"

    data = generate_request_data(endpoint)

    # -------- Positive Test --------
    ts_code += "  test('positive test', async ({ }) => {\n"
    ts_code += "    const apiRequest = await request.newContext();\n"
    if method in ["get","delete"] or data is None:
        ts_code += f"    const response = await apiRequest.{method}('{path}');\n"
    else:
        ts_code += f"    const response = await apiRequest.{method}('{path}', {{ data: {json.dumps(data, indent=6)} }});\n"
    ts_code += "    console.log(await response.text());\n"
    for code, resp in endpoint.get("responses", {}).items():
        if str(code).startswith("2"):
            ts_code += f"    expect(response.status()).toBe({code});\n"
    ts_code += "  });\n\n"

    # -------- Negative Tests (1 test per status code) --------
    if endpoint.get("requestBody"):
        for key, prop in endpoint.get("requestBody",{}).get("properties",{}).items():
            invalid_values = generate_invalid_values(prop)
            error_codes = [int(c) for c in endpoint.get("responses",{}) if str(c).startswith("4") or str(c).startswith("5")]
            for val in invalid_values:
                for code in error_codes:
                    body_invalid = generate_minimal_body(endpoint["requestBody"])
                    body_invalid[key] = val
                    ts_code += f"  test('negative test {key}={val} -> {code}', async ({'{'} {'}'}) => {{\n"
                    ts_code += "    const apiRequest = await request.newContext();\n"
                    ts_code += f"    const response = await apiRequest.{method}('{path}', {{ data: {json.dumps(body_invalid, indent=6)} }});\n"
                    ts_code += "    console.log(await response.text());\n"
                    ts_code += f"    expect(response.status()).toBe({code});\n"
                    ts_code += "  });\n\n"

    ts_code += "});\n"
    return filename+".spec.ts", ts_code

# ---------- Write files ----------
for endpoint in endpoints:
    filename, ts_content = generate_tests(endpoint)
    filepath = os.path.join(TESTS_DIR, filename)
    with open(filepath, "w", encoding="utf-8") as f:
        f.write(ts_content)

print(f"Playwright tests generated in folder: {TESTS_DIR}")
