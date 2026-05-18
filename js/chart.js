let chart = null;

export function renderChart(transactions, expenseChartElement) {
    const categoryData = transactions.reduce((acc, item) => {
        acc[item.category] = (acc[item.category] || 0) + Number(item.amount);
        return acc;
    }, {});

    const labels = Object.keys(categoryData);
    const data = Object.values(categoryData);

    // Mapping warna sesuai variabel CSS Anda
    const colorPalette = {
        Food: '#f97316',
        Transport: '#3b82f6',
        Shopping: '#a855f7',
        Default: '#cbd5e1'
    };

    const bgColors = labels.map(label => colorPalette[label] || colorPalette.Default);

    if (chart) chart.destroy();

    if (expenseChartElement && labels.length > 0) {
        chart = new Chart(expenseChartElement, {
            type: "doughnut", // UX: Doughnut chart lebih modern dari Pie chart
            data: {
                labels: labels,
                datasets: [{
                    data: data,
                    backgroundColor: bgColors,
                    borderWidth: 0,
                    hoverOffset: 4
                }],
            },
            options: {
                responsive: true,
                cutout: '65%', // Memberi ruang kosong di tengah
                plugins: {
                    legend: { position: 'bottom' }
                }
            }
        });
    }
}