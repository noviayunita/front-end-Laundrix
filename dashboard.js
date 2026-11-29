const userAktif = localStorage.getItem("laundrixActiveUser") || "Pelanggan";

document.getElementById("nama-user-nav").innerText = userAktif;
document.getElementById("nama-user-dashboard").innerText = userAktif;
document.getElementById("avatar-huruf").innerText = userAktif.charAt(0).toUpperCase();

function logoutAkun() {
    localStorage.removeItem("laundrixActiveUser");
    alert("Anda telah berhasil logout.");
    window.location.href = "landingpage.html";
}