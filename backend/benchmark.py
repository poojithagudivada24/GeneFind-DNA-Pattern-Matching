
import subprocess
import re
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent

def run_algorithm(executable, sequence, pattern):
    result = subprocess.run(
        [str(BASE_DIR / executable)],
        input=sequence + "\n" + pattern + "\n",
        capture_output=True,
        text=True,
        cwd=str(BASE_DIR),
        timeout=30
    )

    if result.returncode != 0:
        raise RuntimeError(result.stderr or "Algorithm execution failed")

    match = re.search(r"COMPARISONS=(\d+)", result.stdout)

    if not match:
        raise RuntimeError("Comparison count not found")

    return int(match.group(1))


print("\nGENEFIND - PERFORMANCE ANALYSIS")
print("-" * 65)
print(f"{'Sequence Length':<20}{'KMP':<15}{'Brute Force':<15}")
print("-" * 65)

pattern = "A" * 50

for n in [1000, 3000, 5000]:
    sequence = "A" * n

    kmp_count = run_algorithm("kmp.exe", sequence, pattern)
    brute_count = run_algorithm("brute_force.exe", sequence, pattern)

    print(f"{n:<20}{kmp_count:<15}{brute_count:<15}")

print("-" * 65)
print("Pattern length:", len(pattern))
print("All test sequences contain only A.")
