import os
import json
import re
from dotenv import load_dotenv
from openai import OpenAI
from copy import deepcopy

# ---------------- Config ----------------
load_dotenv()
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
if not OPENAI_API_KEY:
    raise RuntimeError("❌ Set OPENAI_API_KEY in .env")

client = OpenAI(api_key=OPENAI_API_KEY)

PARSED_API_FILE = "parsed_api_petstore3.json"
TESTS_FOLDER = "playwright_tests_petstore"
FIXED_FOLDER = "playwright_tests_fixed_petstore"
os.makedirs(FIXED_FOLDER, exist_ok=True)

# ---------------- Helpers ----------------
def load_parsed_api():
    with open(PARSED_API_FILE, "r", encoding="utf-8") as f:
        return json.load(f)

def find_endpoint_schema(parsed_api, method, path):
    for ep in parsed_api:
        if ep["method"].upper() == method.upper() and ep["path"] == path:
            if ep.get("requestBody"):
                return ep["requestBody"]
            for param in ep.get("parameters", []):
                if param.get("in") == "body" and param.get("schema"):
                    return param["schema"]
    return {}

def extract_describe_and_tests(content):
    describe_match = re.search(r"test\.describe\(['\"](.*?)['\"].*?\{(.*)\}\);", content, re.DOTALL)
    if not describe_match:
        return None, []
    header = describe_match.group(1)
    body_content = describe_match.group(2)
    test_blocks = re.findall(r"(test\(['\"].*?\{.*?\}\s*\);)", body_content, re.DOTALL)
    return header, test_blocks

def generate_base_body(schema):
    """Construiește un body valid minimal bazat pe schema JSON"""
    body = {}
    for k, v in schema.get("properties", {}).items():
        typ = v.get("type", "string")
        if typ == "string":
            body[k] = v.get("example", "string_example")
        elif typ == "integer":
            body[k] = v.get("example", 1)
        elif typ == "number":
            body[k] = v.get("example", 1.0)
        elif typ == "boolean":
            body[k] = True
        elif typ == "object":
            body[k] = {}
        elif typ == "array":
            body[k] = []
        else:
            body[k] = None
    return body

def parse_test_title_for_action(title):
    """Identifică acțiunea negativă din titlu"""
    title = title.lower()
    if "missing" in title:
        return "remove"
    elif "null" in title:
        return "nullify"
    elif "empty" in title:
        return "empty"
    elif "string instead of integer" in title:
        return "wrong_type"
    elif "float instead of integer" in title:
        return "wrong_type_float"
    elif "negative integer" in title:
        return "negative_int"
    else:
        return "none"

def apply_action_to_body(body, schema, action, field):
    """Aplică modificarea negativă la body conform testului"""
    new_body = deepcopy(body)
    if action == "remove":
        new_body.pop(field, None)
    elif action == "nullify":
        new_body[field] = None
    elif action == "empty":
        new_body[field] = "" if schema["properties"][field].get("type") == "string" else 0
    elif action == "wrong_type":
        typ = schema["properties"][field]["type"]
        if typ == "integer":
            new_body[field] = "invalid_string"
        elif typ == "string":
            new_body[field] = 12345
    elif action == "wrong_type_float":
        new_body[field] = 1.5
    elif action == "negative_int":
        new_body[field] = -1
    return new_body

def process_test_file(file_path, parsed_api):
    with open(file_path, "r", encoding="utf-8") as f:
        content = f.read()

    header, test_blocks = extract_describe_and_tests(content)
    if not header:
        print(f"⚠️ No test.describe in {file_path}")
        return

    method_path_match = re.match(r"(\w+)\s+(.*)", header)
    if not method_path_match:
        print(f"⚠️ Invalid header in {file_path}: {header}")
        return
    method, path = method_path_match.group(1), method_path_match.group(2)

    schema = find_endpoint_schema(parsed_api, method, path)
    if not schema:
        print(f"⚠️ No schema found for {method} {path}")
        return

    fixed_tests = []
    for test_block in test_blocks:
        title_match = re.search(r"test\(['\"](.*?)['\"]", test_block)
        title = title_match.group(1) if title_match else "Unnamed Test"

        base_body = generate_base_body(schema)
        action = parse_test_title_for_action(title)

        # Determinăm ce câmp trebuie modificat din titlu (simplu heuristic)
        field = None
        for f in schema.get("properties", {}):
            if f.lower() in title.lower():
                field = f
                break

        if field and action != "none":
            body = apply_action_to_body(base_body, schema, action, field)
        else:
            body = base_body

        body_str = f"const body = {json.dumps(body, indent=2)};"

        # Introducem body-ul corect în test
        test_block_fixed = re.sub(
            r"(async\s*\(\{\s*\}\)\s*=>\s*\{)",
            r"\1\n  " + body_str,
            test_block,
            flags=re.DOTALL
        )

        fixed_tests.append(test_block_fixed)

    fixed_content = f"test.describe('{header}', () => {{\n\n" + "\n\n".join(fixed_tests) + "\n\n});"
    file_name = os.path.basename(file_path)
    fixed_file_path = os.path.join(FIXED_FOLDER, file_name)
    with open(fixed_file_path, "w", encoding="utf-8") as f:
        f.write(fixed_content)

    print(f"✅ Fixed tests written to {fixed_file_path}")

# ---------------- Main ----------------
if __name__ == "__main__":
    parsed_api = load_parsed_api()
    for root, _, files in os.walk(TESTS_FOLDER):
        for file in files:
            if file.endswith(".spec.ts"):
                process_test_file(os.path.join(root, file), parsed_api)
