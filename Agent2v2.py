import os
import json
from openai import OpenAI

from dotenv import load_dotenv

load_dotenv()
# ---------- Config ----------
TESTS_DIR = "playwright_tests_petstore"
if not os.path.exists(TESTS_DIR):
    os.makedirs(TESTS_DIR)

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
if not OPENAI_API_KEY:
    raise Exception("OPENAI_API_KEY not set in environment.")

client = OpenAI(api_key=OPENAI_API_KEY)

# ---------- Load parsed API ----------
with open("parsed_api_petstore3.json", "r", encoding="utf-8") as f:
    endpoints = json.load(f)

# ---------- Helper functions ----------
def generate_test_title(field=None, condition=None):
    """Generează titlu concis și la obiect pentru test"""
    if field and condition:
        return f"{field}_{condition}"
    elif condition:
        return f"{condition}"
    else:
        return "positive_test"

def suggest_negative_tests(field_name, schema):
    """Folosește OpenAI pentru a sugera tipuri de teste negative relevante"""
    prompt = f"""
You are an expert QA automation tester. 
For the field '{field_name}' with JSON schema {json.dumps(schema)}, 
suggest the minimal set of negative test scenarios for API testing. 
Consider type, maxLength, minLength, format, required, and any constraints. 
Return only a JSON list of short descriptive strings suitable as test titles.
"""
    try:
        response = client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[{"role":"user","content":prompt}],
            temperature=0,
            max_tokens=750
        )
        content = response.choices[0].message.content.strip()
        # încercăm să convertim în listă Python
        tests = json.loads(content)
        if isinstance(tests, list):
            return tests
        return []
    except Exception:
        # fallback simplu
        return ["invalid_type", "too_long"]

def get_fields(endpoint):
    """Returnează lista de fields și schema lor, din requestBody sau parameters"""
    fields = {}
    if endpoint.get("requestBody"):
        fields = endpoint["requestBody"].get("properties", {})
    elif "parameters" in endpoint:
        for p in endpoint["parameters"]:
            fields[p["name"]] = p.get("schema", {"type":"string"})
    return fields

# ---------- Generate Playwright tests ----------
def generate_tests(endpoint):
    path = endpoint["path"]
    method = endpoint["method"].lower()
    filename = path.strip("/").replace("/","_") or "root"

    ts_code = "import { test, expect, request } from '@playwright/test';\n\n"
    ts_code += "let apiRequest\n"
    ts_code += "test.beforeAll(async () => {\n"
    ts_code += "  apiRequest = await request.newContext();\n"
    ts_code += "});\n\n"
    ts_code += f"test.describe('{method.upper()} {path}', () => {{\n"
    
    
    # -------- Positive Test --------
    title = generate_test_title(condition="positive")
    ts_code += f"  test('{title}', async ({{ }}) => {{\n"
    ts_code += "    // TODO: Add request and assertions here\n"
    ts_code += "  });\n\n"

    # -------- Negative Tests --------
    fields = get_fields(endpoint)
    for field_name, schema in fields.items():
        negative_titles = suggest_negative_tests(field_name, schema)
        for neg_title in negative_titles:
            ts_code += f"  test('{neg_title}', async ({{ }}) => {{\n"
            ts_code += f"    // TODO: Add request with invalid {field_name}\n"
            ts_code += "  });\n\n"

    ts_code += "});\n"
    return filename+".spec.ts", ts_code

# ---------- Write files ----------
for endpoint in endpoints:
    filename, ts_content = generate_tests(endpoint)
    filepath = os.path.join(TESTS_DIR, filename)
    with open(filepath, "w", encoding="utf-8") as f:
        f.write(ts_content)

print(f"Playwright test structures generated in folder: {TESTS_DIR}")
