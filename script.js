// Menu untuk HP
 const menuToggle = document.querySelector('.menu-toggle'); // Mengambil elemen dengan kelas "menu-toggle"
 const navLinks = document.querySelector('.nav-links'); // Mengambil elemen dengan kelas "nav-links"
 menuToggle.addEventListener('click', () => {   // Menambahkan event listener untuk klik pada menuToggle
     navLinks.classList.toggle('active');   // Menambahkan atau menghapus kelas "active" pada navLinks saat menuToggle diklik
 });
 // Tutup menu saat klik link
 navLinks.querySelectorAll('a').forEach(link => {       // Mengambil semua elemen <a> di dalam navLinks
     link.addEventListener('click', () => {     // Menambahkan event listener untuk setiap link
         navLinks.classList.remove('active');   // Menghapus kelas "active" dari navLinks saat link diklik
     });
 });
 // Pesan saat form dikirim
 const form = document.getElementById('contact-form');  // Mengambil elemen form dengan id "contact-form"
 form.addEventListener('submit', (e) => {   // Menambahkan event listener untuk form submit
     e.preventDefault();    // Mencegah form dari submit default
     alert('Pesan berhasil dikirim! Terima kasih sudah menghubungi saya 😊');   // Menampilkan pesan sukses
     form.reset();    // Mereset form setelah pengiriman
 });