function toggleDeskripsi(event, element) {
    // Jika yang diklik adalah tombol, jangan buka/tutup deskripsi
    if (event.target.tagName === 'BUTTON') return;

    element.classList.toggle("active");
}

function pinjam(namaJam) {
    // Menyimpan pilihan ke sessionStorage agar otomatis terpilih di halaman form
    sessionStorage.setItem("selectedJam", namaJam);
    window.location.href = "peminjaman jam tangan.html";
}
