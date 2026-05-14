// Navigasi Pindah Level
window.nextLevel = function (targetId) {
    const levels = document.querySelectorAll('.game-level');
    levels.forEach(level => {
        level.classList.add('d-none');
        level.classList.remove('active-level');
    });

    const target = document.getElementById(targetId);
    target.classList.remove('d-none');
    target.classList.add('active-level');

    window.scrollTo({ top: 0, behavior: 'smooth' });
};

// Navigasi Tab Grafik
window.switchTab = function (tabName) {
    document.querySelectorAll('.chart-tab').forEach(tab => tab.classList.add('d-none'));
    document.querySelectorAll('.btn-tab').forEach(btn => btn.classList.remove('active'));

    document.getElementById(`tab-${tabName}`).classList.remove('d-none');
    event.target.classList.add('active');
};

// Logika Input Hobi Interaktif
document.addEventListener('DOMContentLoaded', () => {
    const inputHobi = document.getElementById('inputHobi');
    const btnHobi = document.getElementById('btnHobi');
    const hobiContainer = document.getElementById('hobiContainer');

    const tambahHobi = () => {
        const val = inputHobi.value.trim();
        if (val !== '') {
            const span = document.createElement('span');
            span.className = 'hobi-tag';
            span.innerHTML = val.toUpperCase();
            hobiContainer.appendChild(span);
            inputHobi.value = '';
        }
    };

    btnHobi.addEventListener('click', tambahHobi);
    inputHobi.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') tambahHobi();
    });
});