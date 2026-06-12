const form = document.getElementById("profilForm");
const hasilKomentar = document.getElementById("hasilKomentar");
const notif = document.getElementById("notif");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const nama = document.getElementById("nama").value;
    const alamat = document.getElementById("alamat").value;
    const tempatLahir = document.getElementById("tempatLahir").value;
    const tanggalLahir = document.getElementById("tanggalLahir").value;
    const hp = document.getElementById("hp").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const agama = document.getElementById("agama").value;

    const jk = document.querySelector('input[name="jk"]:checked');

    const semuaHobi = document.querySelectorAll(
        'input[name="hobi"]:checked'
    );

    let daftarHobi = [];

    semuaHobi.forEach(function(item){
        daftarHobi.push(item.value);
    });

    let passwordBintang = "";

    for(let i = 0; i < password.length; i++){
        passwordBintang += "*";
    }

    const komentarBaru = document.createElement("div");

    komentarBaru.classList.add("komentar");

    komentarBaru.innerHTML = `
        <h3>✅ Data Berhasil Disimpan</h3>

        <p><b>Nama :</b> ${nama}</p>
        <p><b>Alamat :</b> ${alamat}</p>
        <p><b>Tempat Lahir :</b> ${tempatLahir}</p>
        <p><b>Tanggal Lahir :</b> ${tanggalLahir}</p>
        <p><b>No HP :</b> ${hp}</p>
        <p><b>Email :</b> ${email}</p>
        <p><b>Password :</b> ${passwordBintang}</p>
        <p><b>Jenis Kelamin :</b> ${jk ? jk.value : "-"}</p>
        <p><b>Agama :</b> ${agama}</p>
        <p><b>Hobi :</b> ${
            daftarHobi.length > 0
            ? daftarHobi.join(", ")
            : "-"
        }</p>
    `;

    hasilKomentar.prepend(komentarBaru);

    notif.style.display = "block";
    notif.innerHTML = "✅ Data berhasil dikirim!";

    setTimeout(function(){
        notif.style.display = "none";
    }, 3000);

    form.reset();

});