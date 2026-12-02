const toast = document.querySelector('#toast');
const dialog = document.querySelector('#lessonDialog');
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function openLesson(title, text = 'Pelajaranmu sudah siap. Ayo lanjutkan perjalanan bahasamu!') {
  document.querySelector('#dialogTitle').textContent = title;
  document.querySelector('#dialogText').textContent = text;
  dialog.showModal();
}

const themeToggle = document.querySelector('#themeToggle');
function setTheme(sakura) {
  document.body.classList.toggle('sakura-theme', sakura);
  themeToggle.innerHTML = `${sakura ? '🌌' : '🌸'}<span class="theme-label">Tema ${sakura ? 'Luar Angkasa' : 'Sakura'}</span>`;
  localStorage.setItem('lingo-orbit-theme', sakura ? 'sakura' : 'space');
}
setTheme(localStorage.getItem('lingo-orbit-theme') === 'sakura');
themeToggle.addEventListener('click', () => setTheme(!document.body.classList.contains('sakura-theme')));

document.querySelector('#continueLesson').addEventListener('click', () => openLesson('¡Hola! Percakapan sehari-hari', '🇪🇸 Spanyol · Pelajaran 4 dari 8 · sekitar 12 menit. ¡Vamos!'));
document.querySelectorAll('.course-button').forEach(button => button.addEventListener('click', () => {
  const language = button.dataset.course;
  openLesson(language === 'Spanyol' ? '¡Hola! Percakapan sehari-hari' : 'Bonjour ! Kenalan dalam bahasa Prancis', `🇫🇷🇪🇸 Kursus bahasa ${language} menunggumu. Siapkan 10 menit untuk satu langkah baru!`);
}));
document.querySelectorAll('.lesson-item').forEach(item => item.addEventListener('click', () => {
  const title = item.dataset.lesson;
  if (item.classList.contains('completed')) {
    showToast(`Hebat! “${title}” sudah selesai. Coba ulangi untuk mengingat lebih baik.`);
    return;
  }
  openLesson(title, 'Latihan singkat untuk menjaga streak-mu tetap menyala. Siap mendapatkan XP hari ini?');
}));
document.querySelector('#dialogClose').addEventListener('click', () => dialog.close());
document.querySelector('#dialogCancel').addEventListener('click', () => dialog.close());
document.querySelector('#dialogStart').addEventListener('click', () => {
  const title = document.querySelector('#dialogTitle').textContent;
  dialog.close();
  showToast(`¡Muy bien! Pelajaran “${title}” dimulai. Semangat belajar!`);
});
document.querySelector('#dailyGoal').addEventListener('click', () => showToast('Target harianmu: 20 menit belajar. Kamu pasti bisa!'));
document.querySelector('#periodButton').addEventListener('click', event => {
  const button = event.currentTarget;
  const periods = ['Minggu ini', 'Bulan ini', 'Tahun ini'];
  const next = (periods.indexOf(button.firstChild.textContent.trim()) + 1) % periods.length;
  button.firstChild.textContent = periods[next] + ' ';
  showToast(`Menampilkan ringkasan ${periods[next].toLowerCase()}.`);
});
document.querySelector('#allCourses').addEventListener('click', event => {
  event.preventDefault();
  showToast('Kamu sudah mengikuti semua kursus yang tersedia: Spanyol dan Prancis.');
});
document.querySelector('.tiny-add').addEventListener('click', () => showToast('Bahasa baru segera hadir! Untuk sekarang, selamat menjelajahi Spanyol dan Prancis.'));
document.querySelector('#profileButton').addEventListener('click', () => showToast('Profil Alexandra Putri · Penjelajah bahasa · 1.840 XP'));
document.querySelector('#menuButton').addEventListener('click', () => document.querySelector('#sidebar').classList.toggle('open'));
document.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', () => {
  document.querySelectorAll('.nav-link').forEach(item => item.classList.remove('active'));
  link.classList.add('active');
  document.querySelector('#sidebar').classList.remove('open');
}));
document.querySelector('.notification').addEventListener('click', () => showToast('Kamu sudah membaca semua notifikasi. Tetap semangat belajar!'));
document.querySelector('.top-avatar').addEventListener('click', () => showToast('Profil Alexandra Putri · Penjelajah bahasa'));
