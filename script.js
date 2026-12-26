// Dashboard Kunjungan Wisatawan Mancanegara ke Indonesia
// Data dibaca dari dataset.csv yang bersumber dari BPS.

const numberFormatter = new Intl.NumberFormat("id-ID");
let barMode = "count";

function formatMillions(value) {
  const millions = value / 1000000;

  return `${millions.toLocaleString("id-ID", {
    maximumFractionDigits: 1,
  })} jt`;
}

function formatPercentage(value) {
  return `${value.toLocaleString("id-ID", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}%`;
}

function parseDataset(csvText) {
  const lines = csvText
    .trim()
    .split(/\r?\n/)
    .filter((line) => line.trim() !== "");

  // Baris pertama adalah header, jadi data dimulai dari baris kedua.
  return lines.slice(1).map((line) => {
    const [jenisData, label, tahun, jumlahKunjungan] = line.split(",");

    return {
      jenisData: jenisData.trim(),
      label: label.trim(),
      tahun: Number(tahun),
      jumlahKunjungan: Number(jumlahKunjungan),
    };
  });
}

async function loadDataset() {
  const response = await fetch("dataset.csv");

  if (!response.ok) {
    throw new Error(`dataset.csv gagal dimuat: ${response.status}`);
  }

  const csvText = await response.text();
  return parseDataset(csvText);
}

function setActiveButton(buttons, activeButton) {
  buttons.forEach((button) => {
    button.classList.toggle("is-active", button === activeButton);
  });
}

async function initDashboard() {
  try {
    if (typeof Chart === "undefined") {
      throw new Error("Library Chart.js gagal dimuat.");
    }

    const rows = await loadDataset();

    const trendRows = rows
      .filter((row) => row.jenisData === "tren")
      .sort((a, b) => a.tahun - b.tahun);

    const entryPointRows = rows.filter((row) => row.jenisData === "gerbang");

    const entryTypeRows = rows.filter((row) => row.jenisData === "jalur_masuk");

    Chart.defaults.font.family = 'Inter, "Segoe UI", Arial, sans-serif';
    Chart.defaults.color = "#5b7183";

    // 1. Line chart: tren kunjungan wisatawan mancanegara
    const trendChart = new Chart(document.getElementById("trendChart"), {
      type: "line",
      data: {
        labels: trendRows.map((row) => row.tahun),
        datasets: [
          {
            label: "Kunjungan wisatawan mancanegara",
            data: trendRows.map((row) => row.jumlahKunjungan),
            borderColor: "#0f766e",
            backgroundColor: "rgba(20, 184, 166, 0.16)",
            borderWidth: 3,
            fill: true,
            tension: 0.35,
            pointRadius: 4,
            pointHoverRadius: 6,
            pointBackgroundColor: "#ffffff",
            pointBorderColor: "#0f766e",
            pointBorderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: "index",
          intersect: false,
        },
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            callbacks: {
              label(context) {
                return ` ${numberFormatter.format(context.parsed.y)} kunjungan`;
              },
            },
          },
        },
        scales: {
          x: {
            grid: {
              display: false,
            },
            title: {
              display: true,
              text: "Tahun",
            },
          },
          y: {
            beginAtZero: true,
            ticks: {
              callback(value) {
                return formatMillions(value);
              },
            },
            title: {
              display: true,
              text: "Jumlah kunjungan",
            },
          },
        },
      },
    });

    // Kontrol line chart: semua tahun atau rentang tahun pilihan
    const trendAllButton = document.querySelector('[data-trend-mode="all"]');
    const trendStartYearSelect = document.getElementById(
      "trendStartYearSelect",
    );
    const trendEndYearSelect = document.getElementById("trendEndYearSelect");
    const trendFeedback = document.getElementById("trendFeedback");

    function showAllTrendYears() {
      const dataset = trendChart.data.datasets[0];

      trendChart.data.labels = trendRows.map((row) => row.tahun);
      dataset.data = trendRows.map((row) => row.jumlahKunjungan);
      dataset.pointRadius = 4;
      dataset.pointHoverRadius = 6;
      dataset.pointBackgroundColor = "#ffffff";
      dataset.pointBorderColor = "#0f766e";
      dataset.pointBorderWidth = 2;
      trendChart.update();

      trendAllButton.classList.add("is-active");
      trendStartYearSelect.classList.remove("is-active");
      trendEndYearSelect.classList.remove("is-active");
      trendFeedback.textContent =
        "Menampilkan semua tahun 2016–2025 · Total periode 109,93 juta kunjungan · Puncak pada 2019 · Titik terendah pada 2021";
    }

    function showTrendYearRange() {
      let startYear = Number(trendStartYearSelect.value);
      let endYear = Number(trendEndYearSelect.value);

      // Jika tahun awal lebih besar, tukar otomatis agar rentangnya tetap valid.
      if (startYear > endYear) {
        [startYear, endYear] = [endYear, startYear];
        trendStartYearSelect.value = String(startYear);
        trendEndYearSelect.value = String(endYear);
      }

      const filteredRows = trendRows.filter(
        (row) => row.tahun >= startYear && row.tahun <= endYear,
      );
      const dataset = trendChart.data.datasets[0];

      trendChart.data.labels = filteredRows.map((row) => row.tahun);
      dataset.data = filteredRows.map((row) => row.jumlahKunjungan);
      dataset.pointRadius = 5;
      dataset.pointHoverRadius = 7;
      dataset.pointBackgroundColor = "#ffffff";
      dataset.pointBorderColor = "#0f766e";
      dataset.pointBorderWidth = 2;
      trendChart.update();

      trendAllButton.classList.remove("is-active");
      trendStartYearSelect.classList.add("is-active");
      trendEndYearSelect.classList.add("is-active");

      const totalRange = filteredRows.reduce(
        (sum, row) => sum + row.jumlahKunjungan,
        0,
      );
      const firstRow = filteredRows[0];
      const lastRow = filteredRows[filteredRows.length - 1];
      const highestRow = filteredRows.reduce((highest, row) =>
        row.jumlahKunjungan > highest.jumlahKunjungan ? row : highest,
      );
      const lowestRow = filteredRows.reduce((lowest, row) =>
        row.jumlahKunjungan < lowest.jumlahKunjungan ? row : lowest,
      );

      if (filteredRows.length === 1) {
        trendFeedback.textContent =
          `Menampilkan tahun ${startYear} · ` +
          `${numberFormatter.format(firstRow.jumlahKunjungan)} kunjungan`;
        return;
      }

      const change =
        ((lastRow.jumlahKunjungan - firstRow.jumlahKunjungan) /
          firstRow.jumlahKunjungan) *
        100;
      const changeText = `${change > 0 ? "+" : ""}${formatPercentage(change)}`;

      trendFeedback.textContent =
        `Menampilkan ${startYear}–${endYear} (${filteredRows.length} tahun) · ` +
        `Total ${numberFormatter.format(totalRange)} kunjungan · ` +
        `${numberFormatter.format(firstRow.jumlahKunjungan)} → ${numberFormatter.format(lastRow.jumlahKunjungan)} (${changeText}) · ` +
        `Tertinggi ${highestRow.tahun} · Terendah ${lowestRow.tahun}`;
    }

    trendAllButton.addEventListener("click", showAllTrendYears);
    trendStartYearSelect.addEventListener("change", showTrendYearRange);
    trendEndYearSelect.addEventListener("change", showTrendYearRange);

    // Kartu ringkasan menurut tahun pilihan
    const summaryYearSelect = document.getElementById("summaryYearSelect");
    const summaryTotalLabel = document.getElementById("summaryTotalLabel");
    const summaryTotalValue = document.getElementById("summaryTotalValue");
    const summaryTotalNote = document.getElementById("summaryTotalNote");
    const summaryGrowthLabel = document.getElementById("summaryGrowthLabel");
    const summaryGrowthValue = document.getElementById("summaryGrowthValue");
    const summaryGrowthNote = document.getElementById("summaryGrowthNote");
    const summaryGatewayLabel = document.getElementById("summaryGatewayLabel");
    const summaryGatewayValue = document.getElementById("summaryGatewayValue");
    const summaryGatewayNote = document.getElementById("summaryGatewayNote");
    const summaryRecoveryValue = document.getElementById(
      "summaryRecoveryValue",
    );
    const summaryRecoveryNote = document.getElementById("summaryRecoveryNote");

    function formatMillionsCard(value) {
      return `${(value / 1000000).toLocaleString("id-ID", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })} juta`;
    }

    function updateSummaryCards() {
      const selectedYear = Number(summaryYearSelect.value);
      const selectedRow = trendRows.find((row) => row.tahun === selectedYear);
      const previousRow = trendRows.find(
        (row) => row.tahun === selectedYear - 1,
      );
      const baseline2019 = trendRows.find((row) => row.tahun === 2019);
      const topGateway = entryPointRows
        .filter((row) => row.tahun === selectedYear)
        .sort((a, b) => b.jumlahKunjungan - a.jumlahKunjungan)[0];

      summaryTotalLabel.textContent = `Total Kunjungan ${selectedYear}`;
      summaryTotalValue.textContent = formatMillionsCard(
        selectedRow.jumlahKunjungan,
      );
      summaryTotalNote.textContent = `${numberFormatter.format(selectedRow.jumlahKunjungan)} kunjungan`;

      summaryGrowthLabel.textContent = `Pertumbuhan ${selectedYear}`;

      if (previousRow) {
        const growth =
          ((selectedRow.jumlahKunjungan - previousRow.jumlahKunjungan) /
            previousRow.jumlahKunjungan) *
          100;

        summaryGrowthValue.textContent = `${growth > 0 ? "+" : ""}${formatPercentage(growth)}`;
        summaryGrowthNote.textContent = `Dibandingkan tahun ${selectedYear - 1}`;
      } else {
        summaryGrowthValue.textContent = "—";
        summaryGrowthNote.textContent =
          "Data pembanding 2015 tidak ditampilkan";
      }

      const gatewayType = topGateway.label.startsWith("Pelabuhan")
        ? "Pelabuhan"
        : "Bandara";
      const gatewayShare =
        (topGateway.jumlahKunjungan / selectedRow.jumlahKunjungan) * 100;

      summaryGatewayLabel.textContent = `${gatewayType} Tersibuk`;
      summaryGatewayValue.textContent = topGateway.label
        .replace("Bandara ", "")
        .replace("Pelabuhan ", "");
      summaryGatewayNote.textContent =
        `${numberFormatter.format(topGateway.jumlahKunjungan)} kunjungan atau ` +
        `${formatPercentage(gatewayShare)}`;

      const recovery =
        (selectedRow.jumlahKunjungan / baseline2019.jumlahKunjungan) * 100;
      summaryRecoveryValue.textContent = formatPercentage(recovery);

      if (selectedYear < 2019) {
        summaryRecoveryNote.textContent =
          "Masih di bawah capaian prapandemi 2019";
      } else if (selectedYear === 2019) {
        summaryRecoveryNote.textContent = "Capaian tertinggi sebelum pandemi";
      } else {
        summaryRecoveryNote.textContent =
          "Belum sepenuhnya kembali ke level prapandemi";
      }
    }

    summaryYearSelect.addEventListener("change", updateSummaryCards);
    updateSummaryCards();

    // 2. Bar chart: lima bandara/pelabuhan tersibuk menurut tahun pilihan
    const entryPointYearSelect = document.getElementById(
      "entryPointYearSelect",
    );
    const entryTypeYearSelect = document.getElementById("entryTypeYearSelect");
    const entryPointYear = document.getElementById("entryPointYear");
    const entryTypeYear = document.getElementById("entryTypeYear");
    const entryPointDescription = document.getElementById(
      "entryPointDescription",
    );
    const entryPointNote = document.getElementById("entryPointNote");
    const entryTypeDescription = document.getElementById(
      "entryTypeDescription",
    );
    const entryTypeNote = document.getElementById("entryTypeNote");

    let selectedEntryPointYear = Number(entryPointYearSelect.value);
    let selectedEntryTypeYear = Number(entryTypeYearSelect.value);
    let selectedEntryPointRows = [];
    let selectedEntryTypeRows = [];
    let selectedEntryPointTotal = 0;
    let selectedEntryTypeTotal = 0;
    let selectedEntryTypeIndex = -1;

    function getRowsByYear(rowsToFilter, year) {
      return rowsToFilter.filter((row) => row.tahun === year);
    }

    function getTotalByYear(year) {
      return trendRows.find((row) => row.tahun === year).jumlahKunjungan;
    }

    function shortGatewayLabel(label) {
      return label.replace("Bandara ", "").replace("Pelabuhan ", "");
    }

    function updateSelectedEntryPointData() {
      selectedEntryPointRows = getRowsByYear(
        entryPointRows,
        selectedEntryPointYear,
      ).sort((a, b) => b.jumlahKunjungan - a.jumlahKunjungan);
      selectedEntryPointTotal = getTotalByYear(selectedEntryPointYear);
    }

    function updateSelectedEntryTypeData() {
      const jalurOrder = ["Jalur Udara", "Jalur Laut", "Jalur Darat"];

      selectedEntryTypeRows = getRowsByYear(
        entryTypeRows,
        selectedEntryTypeYear,
      ).sort(
        (a, b) => jalurOrder.indexOf(a.label) - jalurOrder.indexOf(b.label),
      );
      selectedEntryTypeTotal = getTotalByYear(selectedEntryTypeYear);
    }

    updateSelectedEntryPointData();
    updateSelectedEntryTypeData();

    const entryPointChart = new Chart(
      document.getElementById("entryPointChart"),
      {
        type: "bar",
        data: {
          labels: selectedEntryPointRows.map((row) =>
            shortGatewayLabel(row.label),
          ),
          datasets: [
            {
              label: "Kunjungan",
              data: selectedEntryPointRows.map((row) => row.jumlahKunjungan),
              backgroundColor: [
                "#0f766e",
                "#2563eb",
                "#f59e0b",
                "#f97316",
                "#7c3aed",
              ],
              borderRadius: 8,
              maxBarThickness: 34,
            },
          ],
        },
        options: {
          indexAxis: "y",
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: false,
            },
            tooltip: {
              callbacks: {
                title(context) {
                  return selectedEntryPointRows[context[0].dataIndex].label;
                },
                label(context) {
                  const row = selectedEntryPointRows[context.dataIndex];
                  const percentage =
                    (row.jumlahKunjungan / selectedEntryPointTotal) * 100;

                  if (barMode === "percentage") {
                    return ` ${formatPercentage(percentage)} dari total ${selectedEntryPointYear} (${numberFormatter.format(row.jumlahKunjungan)} kunjungan)`;
                  }

                  return ` ${numberFormatter.format(row.jumlahKunjungan)} kunjungan (${formatPercentage(percentage)} dari total)`;
                },
              },
            },
          },
          scales: {
            x: {
              beginAtZero: true,
              ticks: {
                callback(value) {
                  return barMode === "percentage"
                    ? `${value}%`
                    : formatMillions(value);
                },
              },
              title: {
                display: true,
                text: "Jumlah kunjungan",
              },
            },
            y: {
              grid: {
                display: false,
              },
              ticks: {
                autoSkip: false,
                font: {
                  size: 11,
                },
              },
            },
          },
        },
      },
    );

    // 3. Pie chart: kunjungan menurut jenis jalur masuk
    const pieColors = ["#0f766e", "#f59e0b", "#f97316"];
    const pieFadedColors = [
      "rgba(15, 118, 110, 0.25)",
      "rgba(245, 158, 11, 0.25)",
      "rgba(249, 115, 22, 0.25)",
    ];

    const entryTypeChart = new Chart(
      document.getElementById("entryTypeChart"),
      {
        type: "pie",
        data: {
          labels: selectedEntryTypeRows.map((row) => row.label),
          datasets: [
            {
              label: "Kunjungan",
              data: selectedEntryTypeRows.map((row) => row.jumlahKunjungan),
              backgroundColor: pieColors,
              borderColor: "#ffffff",
              borderWidth: 3,
              offset: [0, 0, 0],
              hoverOffset: 10,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: "bottom",
              labels: {
                usePointStyle: true,
                padding: 18,
              },
            },
            tooltip: {
              callbacks: {
                label(context) {
                  const percentage =
                    (context.parsed / selectedEntryTypeTotal) * 100;

                  return ` ${context.label}: ${numberFormatter.format(
                    context.parsed,
                  )} kunjungan (${formatPercentage(percentage)})`;
                },
              },
            },
          },
        },
      },
    );

    function updateBarChartData() {
      entryPointChart.data.labels = selectedEntryPointRows.map((row) =>
        shortGatewayLabel(row.label),
      );

      entryPointChart.data.datasets[0].data =
        barMode === "percentage"
          ? selectedEntryPointRows.map(
              (row) => (row.jumlahKunjungan / selectedEntryPointTotal) * 100,
            )
          : selectedEntryPointRows.map((row) => row.jumlahKunjungan);

      entryPointChart.options.scales.x.title.text =
        barMode === "percentage"
          ? `Persentase dari total kunjungan ${selectedEntryPointYear}`
          : "Jumlah kunjungan";

      entryPointChart.update();
    }

    function updatePieChartData() {
      entryTypeChart.data.labels = selectedEntryTypeRows.map(
        (row) => row.label,
      );
      entryTypeChart.data.datasets[0].data = selectedEntryTypeRows.map(
        (row) => row.jumlahKunjungan,
      );

      if (selectedEntryTypeIndex === -1) {
        entryTypeChart.data.datasets[0].backgroundColor = pieColors;
        entryTypeChart.data.datasets[0].offset = [0, 0, 0];
      } else {
        entryTypeChart.data.datasets[0].backgroundColor = pieColors.map(
          (color, index) =>
            index === selectedEntryTypeIndex ? color : pieFadedColors[index],
        );
        entryTypeChart.data.datasets[0].offset = pieColors.map((_, index) =>
          index === selectedEntryTypeIndex ? 18 : 0,
        );
      }

      entryTypeChart.update();
    }

    function updateEntryPointTexts() {
      const topGateway = selectedEntryPointRows[0];
      const topGatewayPercentage =
        (topGateway.jumlahKunjungan / selectedEntryPointTotal) * 100;

      const topFiveTotal = selectedEntryPointRows.reduce(
        (sum, row) => sum + row.jumlahKunjungan,
        0,
      );
      const topFivePercentage = (topFiveTotal / selectedEntryPointTotal) * 100;

      entryPointYear.textContent = selectedEntryPointYear;

      entryPointDescription.textContent =
        `${topGateway.label} menjadi gerbang kedatangan tersibuk pada ` +
        `${selectedEntryPointYear} dengan ${numberFormatter.format(topGateway.jumlahKunjungan)} ` +
        `kunjungan atau ${formatPercentage(topGatewayPercentage)} dari total nasional.`;

      entryPointNote.textContent =
        `Lima gerbang tersibuk menyumbang ${formatPercentage(topFivePercentage)} ` +
        `dari total kunjungan wisatawan mancanegara pada ${selectedEntryPointYear}.`;
    }

    function updateEntryTypeTexts() {
      const dominantRoute = selectedEntryTypeRows.reduce((highest, row) =>
        row.jumlahKunjungan > highest.jumlahKunjungan ? row : highest,
      );
      const dominantRoutePercentage =
        (dominantRoute.jumlahKunjungan / selectedEntryTypeTotal) * 100;

      entryTypeYear.textContent = selectedEntryTypeYear;

      entryTypeDescription.textContent =
        `${dominantRoute.label} menjadi jalur kedatangan terbanyak pada ` +
        `${selectedEntryTypeYear}, yaitu ${formatPercentage(dominantRoutePercentage)} ` +
        `dari total kunjungan.`;

      entryTypeNote.textContent =
        `Jalur laut dan darat mencakup gerbang utama serta perbatasan pada ` +
        `${selectedEntryTypeYear}.`;
    }

    function updateEntryPointChart() {
      updateSelectedEntryPointData();
      updateBarChartData();
      updateEntryPointTexts();
    }

    function updateEntryTypeChart() {
      updateSelectedEntryTypeData();
      updatePieChartData();
      updateEntryTypeTexts();
    }

    entryPointYearSelect.addEventListener("change", () => {
      selectedEntryPointYear = Number(entryPointYearSelect.value);
      updateEntryPointChart();
    });

    entryTypeYearSelect.addEventListener("change", () => {
      selectedEntryTypeYear = Number(entryTypeYearSelect.value);
      updateEntryTypeChart();
    });

    // Tombol jumlah kunjungan / persentase pada bar chart
    const barButtons = document.querySelectorAll("[data-bar-mode]");

    barButtons.forEach((button) => {
      button.addEventListener("click", () => {
        barMode = button.dataset.barMode;
        updateBarChartData();
        setActiveButton(barButtons, button);
      });
    });

    // Tombol untuk menyorot irisan pie chart
    const entryTypeButtons = document.querySelectorAll("[data-entry-type]");
    const entryTypeIndex = {
      all: -1,
      air: 0,
      sea: 1,
      land: 2,
    };

    entryTypeButtons.forEach((button) => {
      button.addEventListener("click", () => {
        selectedEntryTypeIndex = entryTypeIndex[button.dataset.entryType];
        updatePieChartData();
        setActiveButton(entryTypeButtons, button);
      });
    });

    updateEntryPointTexts();
    updateEntryTypeTexts();
  } catch (error) {
    console.error(error);
    alert(
      "Dashboard gagal dimuat. Pastikan dataset.csv berada di folder yang sama dan dashboard dibuka melalui Go Live atau Vercel.",
    );
  }
}

initDashboard();

// Animasi kartu saat masuk ke layar
const revealItems = document.querySelectorAll(
  ".chart-card, .insights-card, .info-card, .gateway-toolbar, .summary-toolbar",
);

revealItems.forEach((item) => item.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}
