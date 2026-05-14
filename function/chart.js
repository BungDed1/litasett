document.addEventListener('DOMContentLoaded', () => {
    // DATA UTAMA (SERAGAM UNTUK SEMUA DIAGRAM)
    const hobiLabels = ['Membaca', 'Olahraga', 'Musik', 'Menggambar'];
    const hobiData = [8, 12, 5, 5];
    const hobiColors = ['#FF52A2', '#FFD700', '#40E0D0', '#4A90E2']; // Pink, Kuning, Cyan, Biru

    // Konfigurasi Font Global agar Children-Style (Poppins & Bold)
    Chart.defaults.font.family = "'Poppins', sans-serif";
    Chart.defaults.font.weight = '800';
    Chart.defaults.color = '#2D3436'; // Warna border gelap agar kontras

    // 1. RENDER DIAGRAM BATANG
    const ctxBar = document.getElementById('barChart').getContext('2d');
    new Chart(ctxBar, {
        type: 'bar',
        data: {
            labels: hobiLabels,
            datasets: [{
                label: 'Jumlah Siswa',
                data: hobiData,
                backgroundColor: hobiColors,
                borderWidth: 3,
                borderColor: '#2D3436',
                borderRadius: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 15,
                    grid: { color: '#dfe6e9' }
                },
                x: { grid: { display: false } }
            },
            plugins: { legend: { display: false } }
        }
    });

    // 2. RENDER DIAGRAM GARIS (SUDAH DIGANTI JADI HOBI)
    const ctxLine = document.getElementById('lineChart').getContext('2d');
    new Chart(ctxLine, {
        type: 'line',
        data: {
            labels: hobiLabels,
            datasets: [{
                label: 'Tren Hobi',
                data: hobiData,
                borderColor: '#FF52A2', // Pink Primary
                backgroundColor: 'rgba(255, 82, 162, 0.2)',
                borderWidth: 5,
                pointBackgroundColor: '#FFD700', // Titik Kuning
                pointBorderColor: '#2D3436',
                pointBorderWidth: 3,
                pointRadius: 8,
                pointHoverRadius: 10,
                fill: true,
                tension: 0.4 // Membuat garis melengkung smooth
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 15,
                    grid: { color: '#dfe6e9' }
                }
            },
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: (context) => ` ${context.raw} Siswa menyukai ini`
                    }
                }
            }
        }
    });

    // 3. RENDER DIAGRAM LINGKARAN (DOUGHNUT STYLE)
    const ctxPie = document.getElementById('pieChart').getContext('2d');
    new Chart(ctxPie, {
        type: 'doughnut',
        data: {
            labels: hobiLabels,
            datasets: [{
                data: hobiData,
                backgroundColor: hobiColors,
                borderWidth: 4,
                borderColor: '#2D3436',
                hoverOffset: 20
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { padding: 20, usePointStyle: true }
                }
            }
        }
    });
});