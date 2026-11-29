const namaUser = localStorage.getItem("namaUser");
const avatarHuruf = document.getElementById("avatar-huruf");
const namaUserNav = document.getElementById("nama-user-nav");
const namaUserDashboard = document.getElementById("nama-user-dashboard");

if (avatarHuruf ) {
    avatarHuruf.InnerText = namaUser.charAt(0).toUpperCase();
}
if (namaUserNav) {
    namaUserNav.innerText = namaUser;
}
if (namaUserDashboard) {
    namaUserDashboard.innerText = namaUser;
}

function logoutAkun() {
    alert("Anda telah berhasil Keluar.");
    window.location.href = "login.html";
}

muatProfilDashboard();