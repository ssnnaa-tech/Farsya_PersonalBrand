// Tunggu sampai semua elemen HTML sudah dimuat di browser
document.addEventListener('DOMContentLoaded', () => {

  // ===============================
  // ACCORDION PANEL
  // ===============================
  const panels = document.querySelectorAll('.panel');
  const owl = document.getElementById('owl');
  const owlStage = document.querySelector('.owl-stage');

  panels.forEach(panel => {
    const head = panel.querySelector('.panel-head');

    head.addEventListener('click', () => {

      const isOpen = panel.classList.contains('open');

      // Tutup semua panel
      panels.forEach(p => p.classList.remove('open'));

      // Buka panel yang diklik
      if (!isOpen) {
        panel.classList.add('open');
      }
    });
  });

  // ===============================
  // OWL FOLLOW MOUSE (KHUSUS PANEL PROJEK)
  // ===============================
  if (owl && owlStage) {

    owlStage.addEventListener('mousemove', (e) => {
      const rect = owlStage.getBoundingClientRect();

      const x = e.clientX - rect.left - owl.offsetWidth / 2;
      const y = e.clientY - rect.top - owl.offsetHeight / 2;

      owl.style.transform = `translate(${x}px, ${y}px)`;
    });

    // Saat mouse keluar, owl balik ke posisi awal
    owlStage.addEventListener('mouseleave', () => {
      owl.style.transform = 'translate(0, 40px)';
    });
  }

});
