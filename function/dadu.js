document.addEventListener('DOMContentLoaded', () => {
    const btnLemparDadu = document.getElementById('btnLemparDadu');
    const hasilContainer = document.getElementById('hasilDaduContainer');

    const makanan = ['Klepon', 'Kue Talam', 'Serabi Solo', 'Pukis', 'Gethuk Lindri', 'Risol'];
    let daduChartInstance = null;

    btnLemparDadu.addEventListener('click', () => {
        btnLemparDadu.innerHTML = '<i class="fa-solid fa-spinner fa-spin me-2"></i>MENGACAK DADU...';
        btnLemparDadu.disabled = true;

        setTimeout(() => {
            let frekuensi = [0, 0, 0, 0, 0, 0];

            for (let i = 0; i < 30; i++) {
                const randomIdx = Math.floor(Math.random() * makanan.length);
                frekuensi[randomIdx]++;
            }

            let htmlContent = `
                <div class="w-100 text-start" style="animation: popIn 0.5s ease-out;">
                    <h5 class="fw-bold text-center mb-3 text-pink">Hasil 30x Lemparan</h5>
                    <div class="table-responsive mb-3">
                        <table class="table table-bordered border-dark align-middle text-center mb-0">
                            <thead class="bg-yellow border-dark">
                                <tr>
                                    <th>Menu</th>
                                    <th>Frekuensi</th>
                                </tr>
                            </thead>
                            <tbody class="fw-bold">
            `;

            for (let i = 0; i < makanan.length; i++) {
                htmlContent += `
                    <tr>
                        <td class="text-start">${makanan[i]}</td>
                        <td class="text-pink fs-5">${frekuensi[i]}</td>
                    </tr>
                `;
            }

            htmlContent += `
                            </tbody>
                        </table>
                    </div>
                    <div style="height: 250px; position: relative;">
                        <canvas id="daduChart"></canvas>
                    </div>
                </div>
            `;

            hasilContainer.innerHTML = htmlContent;
            hasilContainer.classList.remove('d-flex', 'justify-content-center', 'flex-column');

            const ctxDadu = document.getElementById('daduChart').getContext('2d');

            if (daduChartInstance) {
                daduChartInstance.destroy();
            }

            daduChartInstance = new Chart(ctxDadu, {
                type: 'bar',
                data: {
                    labels: makanan,
                    datasets: [{
                        label: 'Frekuensi',
                        data: frekuensi,
                        backgroundColor: '#40E0D0',
                        borderColor: '#2D3436',
                        borderWidth: 2,
                        borderRadius: 8
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        y: { beginAtZero: true, ticks: { stepSize: 1 } }
                    },
                    plugins: { legend: { display: false } }
                }
            });

            btnLemparDadu.innerHTML = '<i class="fa-solid fa-rotate-right me-2"></i>ACAK ULANG DATA';
            btnLemparDadu.disabled = false;

        }, 800);
    });
});