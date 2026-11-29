const tujuan = 'index.html';

setTimeout(() => {
  window.location.href = tujuan;
}, 2000);

document.getElementById('lanjut').addEventListener('click', () => {
  window.location.href = tujuan;
});