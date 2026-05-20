// Inisialisasi data dari LocalStorage
let data = JSON.parse(localStorage.getItem("peminjaman")) || [];
const form = document.getElementById("formPinjam");
const tabel = document.getElementById("dataPinjam");
const selectJam = document.getElementById("jam");

// Fungsi auto-select dari halaman beranda
const selected = sessionStorage.getItem("selectedJam");
if (selected) {
    selectJam.value = selected;
    sessionStorage.removeItem("selectedJam");
}

function tampilData() {
    tabel.innerHTML = "";
    data.forEach((item, index) => {
        const isDipinjam = item.status === "Dipinjam";
        
        tabel.innerHTML += `
        <tr>
            <td><strong>${item.nama}</strong></td>
            <td>${item.jam}</td>
            <td>${item.tanggal}</td>
            <td>
                <span class="status-badge ${isDipinjam ? 'status-dipinjam' : 'status-kembali'}">
                    ${item.status}
                </span>
            </td>
            <td>
                <div class="action-cell">
                    ${isDipinjam ? 
                        `<button class="kembali-aksi" onclick="kembalikan(${index})">Kembalikan</button>` 
                        : `<span>✅</span>
                           <button class="hapus-aksi" onclick="hapusData(${index})" title="Hapus Riwayat">
                                <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                    <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"></path>
                                </svg>
                           </button>`
                    }
                </div>
            </td>
        </tr>
        `;
    });
}

// Tambah data baru
form.addEventListener("submit", function(e) {
    e.preventDefault();
    const nama = document.getElementById("nama").value;
    const jam = selectJam.value;
    const tanggal = document.getElementById("tanggal").value;

    data.push({ nama, jam, tanggal, status: "Dipinjam" });
    saveAndReload();
    form.reset();
});

// Ubah status ke dikembalikan
function kembalikan(index) {
    data[index].status = "Dikembalikan";
    saveAndReload();
}

// Hapus data permanen
function hapusData(index) {
    if (confirm("Hapus permanen riwayat peminjaman ini?")) {
        data.splice(index, 1);
        saveAndReload();
    }
}

// Simpan ke LocalStorage dan update tabel
function saveAndReload() {
    localStorage.setItem("peminjaman", JSON.stringify(data));
    tampilData();
}

// Jalankan fungsi saat web dibuka
tampilData();
