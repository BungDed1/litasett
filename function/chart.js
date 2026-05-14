document.addEventListener('DOMContentLoaded', () => {
    const hobiLabels = ['Membaca', 'Olahraga', 'Musik', 'Menggambar'];
    const hobiData = [8, 12, 5, 5];
    const hobiColors = ['#FF52A2', '#FFD700', '#40E0D0', '#4A90E2'];

    // Konfigurasi font global untuk Chart.js agar sesuai tema
    Chart.defaults.font.family = "'Poppins', sans-serif";
    Chart.defaults.font.weight = 'bold';
    Chart.defaults.color = '#2D3436';

    const ctxBar = document.getElementById('barChart').getContext('2d');
    new Chart(ctxBar, {
        type: 'bar',
        data: {
            labels: hobiLabels,
            datasets: [{
                label: 'Siswa',
                data: hobiData,
                backgroundColor: hobiColors,
                borderWidth: 2,
                borderColor: '#2D3436',
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: { y: { beginAtZero: true, max: 15 } },
            plugins: { legend: { display: false } }
        }
    });

    const ctxPie = document.getElementById('pieChart').getContext('2d');
    new Chart(ctxPie, {
        type: 'doughnut',
        data: {
            labels: hobiLabels,
            datasets: [{
                data: hobiData,
                backgroundColor: hobiColors,
                borderWidth: 3,
                borderColor: '#2D3436',
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom' } }
        }
    });

    const suhuLabels = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];
    const suhuData = [24, 26, 28, 25, 27];

    const ctxLine = document.getElementById('lineChart').getContext('2d');
    new Chart(ctxLine, {
        type: 'line',
        data: {
            labels: suhuLabels,
            datasets: [{
                label: 'Suhu (°C)',
                data: suhuData,
                borderColor: '#FF52A2',
                backgroundColor: 'rgba(255, 82, 162, 0.2)',
                borderWidth: 4,
                pointBackgroundColor: '#FFD700',
                pointBorderColor: '#2D3436',
                pointBorderWidth: 3,
                pointRadius: 6,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: { y: { suggestedMin: 20, suggestedMax: 30 } }
        }
    });
});