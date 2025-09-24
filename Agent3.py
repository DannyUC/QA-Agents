import os
import json
from openai import OpenAI
from dotenv import load_dotenv
# ---------------- Config ----------------
load_dotenv()
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
if not OPENAI_API_KEY:
    raise RuntimeError("❌ Set OPENAI_API_KEY in .env")

client = OpenAI(api_key=OPENAI_API_KEY)

PARSED_API_FILE = "parsed_api_petstore3.json"   # Fișierul generat de Agentul 2
TESTS_FOLDER = "playwright_tests_petstore"     # Folder cu testele generate de Agentul 2
OUTPUT_FOLDER = "playwright_tests_with_hints"  # Folder unde salvăm fișierele cu comentarii

os.makedirs(OUTPUT_FOLDER, exist_ok=True)

# ---------------- Helpers ----------------
def load_parsed_api():
    """Încarcă fișierul parsed_api.json"""
    with open(PARSED_API_FILE, "r", encoding="utf-8") as f:
        return json.load(f)

def get_request_body_schema(parsed_api, method, path):
    """Returnează schema requestBody pentru un endpoint, dacă există"""
    for ep in parsed_api:
        if ep["method"].upper() == method.upper() and ep["path"] == path:
            return ep.get("requestBody", {})
    return {}

def generate_test_hints(test_file_content, parsed_api):
    """Trimite conținutul testului și schema către OpenAI pentru a genera comentarii"""
    prompt = f"""
You are a QA assistant.

I will give you a TypeScript Playwright test file and the parsed API JSON.
Your task:

1. Identify all test.describe and test blocks.
2. For each test:
   - Insert comments inside the async block showing the expected request body structure and required fields.
   - Use this format (do NOT generate values, only type/format/required):
     // Hint: Use a request body as follows:
     //   fieldName: type (format: ..., required/optional)
   - Add a comment about expected status code for positive/negative tests.
3. Do NOT modify imports, test structure, or async syntax.
4. Do NOT generate any explanatory text or markdown code fences.
5. For negative tests, indicate which fields are missing or invalid based on the test title.

Test file content:
{test_file_content}

Parsed API JSON:
{json.dumps(parsed_api, indent=2)}

Return ONLY the full TypeScript file with comments inserted as described.
"""
    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[{"role": "user", "content": prompt}],
        temperature=0,
        max_tokens=10000
    )
    return response.choices[0].message.content.strip()

def process_test_file(file_path, parsed_api):
    """Procesează un fișier .spec.ts și generează comentarii folosind OpenAI"""
    with open(file_path, "r", encoding="utf-8") as f:
        content = f.read()

    corrected_content = generate_test_hints(content, parsed_api)

    output_file_path = os.path.join(OUTPUT_FOLDER, os.path.basename(file_path))
    with open(output_file_path, "w", encoding="utf-8") as f:
        f.write(corrected_content)

    print(f"✅ Hints added to {output_file_path}")

# ---------------- Main ----------------
if __name__ == "__main__":
    parsed_api = load_parsed_api()

    for root, _, files in os.walk(TESTS_FOLDER):
        for file in files:
            if file.endswith(".spec.ts"):
                process_test_file(os.path.join(root, file), parsed_api)
