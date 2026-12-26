# 🧬 GeneFind – DNA Sequence Pattern Detection Using KMP

**An interactive DNA sequence pattern-matching application using the Knuth-Morris-Pratt (KMP) and Brute Force algorithms.**

GeneFind is a web-based application developed to identify occurrences of a specific DNA pattern within a larger DNA sequence. It demonstrates efficient string matching by implementing and comparing two algorithms: KMP and Brute Force.

The application combines C-based algorithm implementations with a Python Flask backend and an interactive web dashboard.

---

## 🚀 Features

- **DNA Sequence Validation:** Accepts valid DNA nucleotides (A, T, G, C).
- **KMP Algorithm:** Efficient pattern searching using the Knuth-Morris-Pratt algorithm.
- **Brute Force Algorithm:** Implements the traditional string-matching approach for comparison.
- **LPS Array Generation:** Calculates the Longest Prefix Suffix array used by KMP.
- **Overlapping Pattern Detection:** Identifies multiple and overlapping occurrences.
- **Match Visualization:** Highlights matched nucleotides in the DNA sequence.
- **Performance Analysis:** Displays algorithm comparison counts and benchmark results.
- **Interactive Dashboard:** Provides a user-friendly interface for DNA sequence analysis.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| C | KMP and Brute Force implementations |
| Python | Backend integration |
| Flask | Web application and API |
| HTML | Dashboard structure |
| CSS | Dashboard styling |
| JavaScript | Frontend interactions |
| Chart.js | Performance visualization |

---

## 🧠 Algorithms Implemented

### 1. Knuth-Morris-Pratt (KMP)

KMP is an efficient string-matching algorithm that avoids unnecessary comparisons by using information from previously matched characters.

It constructs an LPS (Longest Prefix Suffix) array to determine how far the pattern can shift after a mismatch.

- Time Complexity: O(n + m)
- Auxiliary Space Complexity: O(m)

### 2. Brute Force String Matching

The Brute Force algorithm checks the pattern at every possible position in the DNA sequence until a match is found or all positions are examined.

- Worst-case Time Complexity: O(n × m)
- Auxiliary Space Complexity: O(1), excluding stored match positions.

Where:
- n = DNA sequence length
- m = Pattern length

---

## 🖥️ Application Screenshots

### 1. GeneFind Dashboard

The main interface for entering a DNA sequence and target pattern.

![GeneFind Dashboard](screenshots/dashboard.webp)

### 2. DNA Pattern Matching Results

Displays matching positions, LPS array, and algorithm comparison information.

![DNA Matching Results](screenshots/matching-results.webp)

### 3. Performance Analysis

Visual comparison of KMP and Brute Force across different DNA sequence lengths.

![Performance Analysis](screenshots/performance.webp)

### 4. Overlapping Pattern Detection

Demonstrates overlapping matches for the sequence `AAAAAA` and pattern `AAA`.

![Overlapping Matches](screenshots/overlapping-matches.webp)

---

## 📊 Experimental Results

The benchmark program was used with a pattern length of 50 and DNA sequences containing repeated A characters.

| Sequence Length | KMP Counter | Brute Force Counter |
|---:|---:|---:|
| 1,000 | 1,000 | 47,550 |
| 3,000 | 3,000 | 147,550 |
| 5,000 | 5,000 | 247,550 |

**Observation:** The benchmark illustrates the efficiency of KMP compared with Brute Force on the tested repetitive sequences.

*Note: These are implementation-specific counters. The KMP and Brute Force implementations do not necessarily count exactly the same type of operation, so the values should not be interpreted as directly equivalent character-comparison counts.*

---

## 📁 Project Structure

```text
GeneFind/
│
├── backend/
│   ├── app.py
│   ├── kmp.c
│   ├── brute_force.c
│   └── benchmark.py
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── datasets/
│   └── sample_dna.txt
│
├── screenshots/
│   ├── dashboard.webp
│   ├── matching-results.webp
│   ├── performance.webp
│   └── overlapping-matches.webp
│
├── README.md
├── requirements.txt
└── .gitignore
```

---

## ⚙️ Installation and Execution

### Prerequisites

- Python installed
- GCC compiler (MinGW or another GCC distribution)
- Git
- Web browser

### Step 1: Clone the repository

```bash
git clone https://github.com/poojithagudivada24/GeneFind-DNA-Pattern-Matching.git
```

### Step 2: Navigate to the project

```bash
cd GeneFind-DNA-Pattern-Matching
```

### Step 3: Install Python dependencies

```bash
py -m pip install -r requirements.txt
```

### Step 4: Compile the C programs

Navigate to the backend folder:

```bash
cd backend
```

Compile the KMP implementation:

```bash
gcc kmp.c -o kmp.exe
```

Compile the Brute Force implementation:

```bash
gcc brute_force.c -o brute_force.exe
```

### Step 5: Start the Flask application

```bash
py app.py
```

### Step 6: Open the application

Open your browser and visit:

```text
http://127.0.0.1:5000
```

---

## 🔬 Sample Test Cases

| DNA Sequence | Pattern | Expected Matching Positions (0-based) |
|---|---|---|
| ATCGATCGATCGTACGATCG | TACG | 12 |
| AAAAAA | AAA | 0, 1, 2, 3 |

These examples demonstrate ordinary pattern matching and overlapping pattern detection.

---

## 🌱 Future Enhancements

- Support for FASTA file uploads.
- Processing larger DNA datasets.
- Integration of additional string-matching algorithms such as Boyer-Moore and Rabin-Karp.
- Enhanced performance visualization.
- Improved dataset management.

---

## 🎯 Applications

- Educational bioinformatics demonstrations.
- DNA sequence pattern searching.
- Understanding string-matching algorithms.
- Algorithm performance analysis.

---

## 👩‍💻 Author

**Poojitha Gudivada**

B.Tech – Computer Science and Engineering  
SRM University-AP

**GitHub:** [poojithagudivada24](https://github.com/poojithagudivada24)

---

## 📌 Disclaimer

GeneFind is an educational project demonstrating DNA sequence pattern matching. It is not intended for medical diagnosis, genetic interpretation, or clinical use.

---

⭐ If you find this project interesting, feel free to explore the repository!