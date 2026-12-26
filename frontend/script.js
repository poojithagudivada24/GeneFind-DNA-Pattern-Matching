
let comparisonChart = null;

async function analyzeDNA() {
    const sequence = document.getElementById("sequence").value.trim().toUpperCase();
    const pattern = document.getElementById("pattern").value.trim().toUpperCase();

    const message = document.getElementById("message");
    const button = document.getElementById("analyzeBtn");

    if (!sequence || !pattern) {
        message.textContent = "Please enter both DNA sequence and pattern.";
        return;
    }

    if (!/^[ATGC]+$/.test(sequence) || !/^[ATGC]+$/.test(pattern)) {
        message.textContent = "Invalid input! Only A, T, G and C are allowed.";
        return;
    }

    if (pattern.length > sequence.length) {
        message.textContent = "Pattern cannot be longer than the DNA sequence.";
        return;
    }

    message.textContent = "Analyzing DNA...";
    button.disabled = true;

    try {
        const response = await fetch("/analyze", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ sequence, pattern })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Analysis failed.");
        }

        displayResults(data);
        message.textContent = "Analysis completed successfully!";

    } catch (error) {
        message.textContent = error.message;
    } finally {
        button.disabled = false;
    }
}

function displayResults(data) {
    document.getElementById("totalMatches").textContent = data.kmp.matches.length;
    document.getElementById("kmpComparisons").textContent = data.kmp.comparisons;
    document.getElementById("bruteComparisons").textContent = data.brute_force.comparisons;
    document.getElementById("sequenceLength").textContent = data.sequence_length;

    document.getElementById("kmpCount").textContent = data.kmp.comparisons;
    document.getElementById("bruteCount").textContent = data.brute_force.comparisons;

    document.getElementById("lpsArray").innerHTML =
        data.kmp.lps.map(value => `<span class="lps-item">${value}</span>`).join("");

    document.getElementById("kmpPositions").textContent =
        formatPositions(data.kmp.matches);

    document.getElementById("brutePositions").textContent =
        formatPositions(data.brute_force.matches);
        highlightMatches(
    document.getElementById("sequence").value.trim().toUpperCase(),
    data.kmp.matches,
    document.getElementById("pattern").value.trim().length
);

    updateChart(data.kmp.comparisons, data.brute_force.comparisons);

    document.getElementById("results").scrollIntoView({ behavior: "smooth" });
}

function formatPositions(matches) {
    if (!matches.length) return "No matches found.";

    return matches.map(index =>
        `Index ${index} (Position ${index + 1})`
    ).join(" | ");
}

function updateChart(kmpCount, bruteCount) {
    const ctx = document.getElementById("comparisonChart");

    if (comparisonChart) {
        comparisonChart.destroy();
    }

    comparisonChart = new Chart(ctx, {
        type: "bar",
        data: {
            labels: ["KMP", "Brute Force"],
            datasets: [{
                label: "Character Comparisons",
                data: [kmpCount, bruteCount],
                backgroundColor: ["#32c7a8", "#e5a34d"],
                borderRadius: 7
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    labels: { color: "#e5eaf3" }
                }
            },
            scales: {
                x: {
                    ticks: { color: "#e5eaf3" },
                    grid: { color: "#293b53" }
                },
                y: {
                    beginAtZero: true,
                    ticks: { color: "#e5eaf3" },
                    grid: { color: "#293b53" }
                }
            }
        }
    });
}

function clearResults() {
    document.getElementById("sequence").value = "";
    document.getElementById("pattern").value = "";
    document.getElementById("message").textContent = "";

    document.querySelectorAll(".stat-card h2").forEach(element => {
        element.textContent = "--";
    });

    document.getElementById("lpsArray").textContent = "--";
    document.getElementById("kmpPositions").textContent = "--";
    document.getElementById("brutePositions").textContent = "--";
    document.getElementById("kmpCount").textContent = "--";
    document.getElementById("bruteCount").textContent = "--";

    if (comparisonChart) {
        comparisonChart.destroy();
        comparisonChart = null;
    }
    document.getElementById("sequenceDisplay").textContent =
    "Run an analysis to visualize matches.";
}

function highlightMatches(sequence, matches, patternLength) {
    const display = document.getElementById("sequenceDisplay");
    const highlighted = new Array(sequence.length).fill(false);

    matches.forEach(start => {
        for (let i = start; i < start + patternLength; i++) {
            highlighted[i] = true;
        }
    });

    display.innerHTML = [...sequence].map((base, index) =>
        `<span class="base ${highlighted[index] ? "match-base" : ""}">${base}</span>`
    ).join("");
}

const benchmarkData = {
    labels: ["1,000", "3,000", "5,000"],
    datasets: [
        {
            label: "KMP",
            data: [1000, 3000, 5000],
            backgroundColor: "#32c7a8",
            borderRadius: 6
        },
        {
            label: "Brute Force",
            data: [47550, 147550, 247550],
            backgroundColor: "#e5a34d",
            borderRadius: 6
        }
    ]
};

new Chart(document.getElementById("benchmarkChart"), {
    type: "bar",
    data: benchmarkData,
    options: {
        responsive: true,
        scales: {
            x: {
                ticks: { color: "#e5eaf3" },
                grid: { color: "#293b53" }
            },
            y: {
                beginAtZero: true,
                ticks: { color: "#e5eaf3" },
                grid: { color: "#293b53" },
                title: {
                    display: true,
                    text: "Character Comparisons",
                    color: "#e5eaf3"
                }
            }
        },
        plugins: {
            legend: {
                labels: { color: "#e5eaf3" }
            }
        }
    }
});

