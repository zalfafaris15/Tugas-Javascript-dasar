document.getElementById("submit-btn").addEventListener("click", function() {
    const nama = document.getElementById("nama").value;
    const nilai = parseFloat(document.getElementById("nilai").value);

    document.getElementById("nama-mhs").textContent = nama;
    document.getElementById("nilai-mhs").textContent = nilai;

    let status = "";
    if (nilai >= 75) {
        status = "Lulus 🎉";
    } else {
        status = "Tidak Lulus ❌";
    }

    document.getElementById("status-kelulusan").textContent = "Status: " + status;

    console.log("Nama Mahasiswa:", nama);
    console.log("Nilai:", nilai);
    console.log("Status:", status);
});
