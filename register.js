function daftarAkun(e) {
    e.preventDefault();

    const username = document.getElementById("reg-username").value;
    const email = document.getElementById("reg-email").value;
    const password = document.getElementById("reg-password").value;

    if (!username || !email || !password) {
        alert("Silakan lengkapi semua data.");
        return;
    }

    alert("Registrasi berhasil! Silakan login.");
    window.location.href = "login.html";
}