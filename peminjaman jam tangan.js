let data = JSON.parse(localStorage.getItem("peminjaman")) || [];
const form = document.getElementById("formPinjam");
const tabel = document.getElementById("dataPinjam");
const selectJam = document.getElementById("jam");

// Fungsi auto-select jam yang diklik dari beranda
const selected = sessionStorage.getItem("selectedJam");
if (selected) {
    selectJam.value = selected;
    sessionStorage.removeItem("selectedJam"); // Bersihkan setelah dipakai
}

function tampilData() { // Malas
    tabel.innerHTML = "";
    data.forEach((item, index) => {
        tabel.innerHTML += `
        <tr>
            <td>${item.nama}</td>
            <td>${item.jam}</td>
            <td>${item.tanggal}</td>
            <td>${item.status}</td>
            <td>
                ${item.status === "Dipinjam" ? 
                `<button class="kembali-aksi" onclick="kembalikan(${index})">Kembalikan</button>` 
                : "-"}
            </td>
        </tr>
        `;
    });
}

form.addEventListener("submit", function(e) {
    e.preventDefault();
    const nama = document.getElementById("nama").value;
    const jam = selectJam.value;
    const tanggal = document.getElementById("tanggal").value;

    data.push({ nama, jam, tanggal, status: "Dipinjam" });
    localStorage.setItem("peminjaman", JSON.stringify(data));
    form.reset();
    tampilData();
});

function kembalikan(index) {
    data[index].status = "Dikembalikan";
    localStorage.setItem("peminjaman", JSON.stringify(data));
    tampilData();
}

tampilData();
