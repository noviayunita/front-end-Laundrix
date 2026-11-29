function masukAkun(e) {
    e.preventDefault();

    const username = document.getElementById("login-username").value;
    const password = document.getElementById("login-password").value;

    if (!username || !password) {
        alert("Silakan isi username dan password terlebih dahulu.");
        return;
    }

    window.location.href = "dashboard.html";
}

function loginGoogle() {
    window.location.href = "dashboard.html";
}