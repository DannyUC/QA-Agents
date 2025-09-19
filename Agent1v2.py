import os
import json
import yaml
from dotenv import load_dotenv
from copy import deepcopy

# ---------- Load environment ----------
load_dotenv()

# ---------- Helper functions ----------
def load_swagger(file_path):
    """Load Swagger YAML or JSON into dict"""
    with open(file_path, "r", encoding="utf-8") as f:
        if file_path.endswith((".yaml", ".yml")):
            return yaml.safe_load(f)
        elif file_path.endswith(".json"):
            return json.load(f)
        else:
            raise ValueError("File must be .yaml, .yml or .json")

def resolve_ref(ref, swagger_json):
    """Resolve $ref, return empty dict if not found"""
    if not ref.startswith("#/"):
        return {}
    parts = ref.lstrip("#/").split("/")
    result = swagger_json
    for p in parts:
        if p not in result:
            print(f"Warning: $ref {ref} not found at {p}")
            return {}
        result = result[p]
    return deepcopy(result)

def expand_schema(obj, swagger_json, seen_refs=None):
    """Recursively expand $ref in schemas and responses with circular reference protection"""
    if seen_refs is None:
        seen_refs = set()

    if isinstance(obj, dict):
        if "$ref" in obj:
            ref = obj["$ref"]
            if ref in seen_refs:
                print(f"Warning: Circular $ref detected: {ref}")
                return {}
            seen_refs.add(ref)
            resolved = resolve_ref(ref, swagger_json)
            if not resolved:
                return {}
            return expand_schema(resolved, swagger_json, seen_refs=set(seen_refs))
        return {k: expand_schema(v, swagger_json, seen_refs=set(seen_refs)) for k, v in obj.items()}

    elif isinstance(obj, list):
        return [expand_schema(i, swagger_json, seen_refs=set(seen_refs)) for i in obj]

    else:
        return obj

# ---------- Main ----------
if __name__ == "__main__":
    swagger_file = "swagger_file/petstore.json"  # <-- schimbă cu fișierul tău
    swagger_dict = load_swagger(swagger_file)

    parsed_endpoints = []

    for path, methods in swagger_dict.get("paths", {}).items():
        for method, info in methods.items():
            endpoint = {
                "path": path,
                "method": method.upper(),
                "tags": info.get("tags", []),
                "parameters": [],
                "requestBody": {},
                "responses": {}
            }

            parameters = info.get("parameters", [])

            # ---------- OpenAPI 3: requestBody ----------
            if "requestBody" in info:
                content = info["requestBody"].get("content", {})
                if "application/json" in content:
                    schema = content["application/json"].get("schema", {})
                    endpoint["requestBody"] = expand_schema(schema, swagger_dict)
                endpoint["parameters"] = parameters  # doar parametrii normali rămân

            else:
                # ---------- Swagger 2: parameters ----------
                body_param_found = False
                new_params = []
                for param in parameters:
                    if param.get("in") == "body" and "schema" in param:
                        schema = param["schema"]
                        endpoint["requestBody"] = expand_schema(schema, swagger_dict)
                        body_param_found = True
                        # nu îl adăugăm la new_params (îl mutăm în requestBody)
                    else:
                        new_params.append(param)

                endpoint["parameters"] = new_params

            # ---------- Responses ----------
            responses = info.get("responses", {})
            for code, resp in responses.items():
                new_resp = {}

                if "$ref" in resp:
                    resolved_resp = resolve_ref(resp["$ref"], swagger_dict)
                    new_resp = expand_schema(resolved_resp, swagger_dict)
                elif "content" in resp and "application/json" in resp["content"]:
                    schema = resp["content"]["application/json"].get("schema", {})
                    new_resp["schema"] = expand_schema(schema, swagger_dict)
                elif "schema" in resp:  # Swagger 2 responses
                    new_resp["schema"] = expand_schema(resp["schema"], swagger_dict)

                if "description" in resp:
                    new_resp["description"] = resp["description"]

                endpoint["responses"][code] = new_resp

            parsed_endpoints.append(endpoint)

    # Salvează JSON-ul complet
    with open("parsed_api_petstore3.json", "w", encoding="utf-8") as f:
        json.dump(parsed_endpoints, f, indent=2)

    print("✅ Parsed API saved to parsed_api_petstore.json")
