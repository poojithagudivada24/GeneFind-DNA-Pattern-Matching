
from flask import Flask, request, jsonify, send_from_directory
import subprocess
import re
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
FRONTEND_DIR = BASE_DIR.parent / "frontend"

app = Flask(__name__)

def run_program(executable, sequence, pattern):
    result = subprocess.run(
        [str(BASE_DIR / executable)],
        input=sequence + "\n" + pattern + "\n",
        capture_output=True,
        text=True,
        cwd=str(BASE_DIR),
        timeout=10
    )

    if result.returncode != 0:
        raise RuntimeError("C algorithm could not process the input.")

    return result.stdout

def parse_values(output):
    data = {}

    for line in output.strip().splitlines():
        if "=" in line:
            key, value = line.split("=", 1)
            data[key] = value

    return data

def parse_integer_list(value):
    if not value:
        return []
    return [int(item) for item in value.split(",")]

@app.route("/")
def home():
    return send_from_directory(FRONTEND_DIR, "index.html")

@app.route("/<path:filename>")
def frontend_files(filename):
    return send_from_directory(FRONTEND_DIR, filename)

@app.route("/analyze", methods=["POST"])
def analyze():
    data = request.get_json(silent=True) or {}

    sequence = data.get("sequence", "")
    pattern = data.get("pattern", "")

    if not isinstance(sequence, str) or not isinstance(pattern, str):
        return jsonify({"error": "Invalid input format."}), 400

    sequence = sequence.strip().upper()
    pattern = pattern.strip().upper()

    if not sequence or not pattern:
        return jsonify({"error": "Enter both sequence and pattern."}), 400

    if len(sequence) > 9999 or len(pattern) > 9999:
        return jsonify({"error": "Input is too long. Maximum length is 9999."}), 400

    if not re.fullmatch(r"[ATGC]+", sequence):
        return jsonify({"error": "DNA sequence must contain only A, T, G and C."}), 400

    if not re.fullmatch(r"[ATGC]+", pattern):
        return jsonify({"error": "DNA pattern must contain only A, T, G and C."}), 400

    if len(pattern) > len(sequence):
        return jsonify({"error": "Pattern cannot be longer than the sequence."}), 400

    try:
        kmp_output = run_program("kmp.exe", sequence, pattern)
        brute_output = run_program("brute_force.exe", sequence, pattern)

        kmp_data = parse_values(kmp_output)
        brute_data = parse_values(brute_output)

        result = {
            "sequence_length": len(sequence),
            "pattern_length": len(pattern),
            "kmp": {
                "lps": parse_integer_list(kmp_data["LPS"]),
                "matches": parse_integer_list(kmp_data["MATCHES"]),
                "comparisons": int(kmp_data["COMPARISONS"])
            },
            "brute_force": {
                "matches": parse_integer_list(brute_data["MATCHES"]),
                "comparisons": int(brute_data["COMPARISONS"])
            }
        }

        return jsonify(result)

    except (subprocess.SubprocessError, OSError, KeyError, ValueError, RuntimeError) as error:
        return jsonify({"error": str(error)}), 500

if __name__ == "__main__":
    app.run(debug=True)
