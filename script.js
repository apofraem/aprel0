const toast = document.querySelector('#toast');
let toastTimer;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

function readStore(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function writeStore(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Storage may be disabled. */ }
}

const curriculum = {
  es: {
    name: 'Bahasa Spanyol', native: 'Español', flag: '🇪🇸', level: 'A1–A2', accent: 'es',
    lessons: [
      { unit: '01 · Fondasi', title: 'Salam & perkenalan', time: '10 menit', category: 'Kosakata', words: [['hola','halo','OH-la'],['buenos días','selamat pagi','BWE-nos DEE-as'],['buenas tardes','selamat sore','BWE-nas TAR-des'],['¿cómo te llamas?','siapa namamu?','KO-mo te YA-mas'],['me llamo…','nama saya…','me YA-mo'],['mucho gusto','senang bertemu','MOO-cho GOOS-to']], grammar: 'Kata tanya ¿cómo? berarti “bagaimana/apa” dalam pertanyaan nama. Gunakan me llamo + nama untuk memperkenalkan diri.', example: '— ¡Hola! ¿Cómo te llamas?\n— Me llamo Ana. ¡Mucho gusto!', question: 'Apa arti “Me llamo Carlos”?', options: ['Nama saya Carlos','Saya tinggal di Carlos','Saya suka Carlos'], answer: 0 },
      { unit: '01 · Fondasi', title: 'Bunyi & alfabet', time: '12 menit', category: 'Pelafalan', words: [['a, e, i, o, u','vokal selalu berbunyi jelas','a, e, i, o, u'],['h','tidak dilafalkan','huruf senyap'],['ñ','seperti “ny”','NY'],['j','seperti h yang kuat','kh'],['ll','sering terdengar seperti y','Y'],['gracias','terima kasih','GRA-syas']], grammar: 'Vokal Spanyol konsisten: a (ah), e (eh), i (i), o (oh), u (u). Huruf h senyap: hola dibaca “ola”.', example: 'España → es-PA-nya · gracias → GRA-syas · hola → O-la', question: 'Bagaimana membaca huruf ñ?', options: ['Seperti “ny”','Seperti “ng”','Tidak dibunyikan'], answer: 0 },
      { unit: '02 · Percakapan', title: 'Angka, hari & waktu', time: '12 menit', category: 'Kosakata', words: [['uno, dos, tres','satu, dua, tiga','OO-no, dos, tres'],['cuatro, cinco','empat, lima','KWA-tro, SEEN-ko'],['hoy / mañana','hari ini / besok','oy / ma-NYA-na'],['lunes','Senin','LOO-nes'],['¿qué hora es?','jam berapa?','ke O-ra es'],['a las dos','pukul dua','a las dos']], grammar: 'Untuk menyebut waktu gunakan ¿Qué hora es? (jam berapa?) dan Son las + jam. Pukul satu: Es la una.', example: '— ¿Qué hora es?\n— Son las dos. (Pukul dua.)', question: 'Bagaimana mengatakan “hari ini”?', options: ['mañana','hoy','lunes'], answer: 1 },
      { unit: '02 · Percakapan', title: 'Pesan makanan', time: '15 menit', category: 'Percakapan', words: [['quisiera…','saya ingin… (sopan)','kee-sye-ra'],['agua','air','A-gwa'],['el menú','menu','el me-NOO'],['la cuenta','tagihan','la KWEN-ta'],['por favor','tolong','por fa-VOR'],['está delicioso','ini lezat','es-TA de-lee-SYO-so']], grammar: 'Quisiera + benda adalah cara sopan memesan. Gunakan por favor untuk “tolong” dan gracias untuk “terima kasih”.', example: 'Quisiera un café y agua, por favor.\n(Saya ingin kopi dan air, tolong.)', question: 'Ungkapan sopan untuk “saya ingin…” adalah…', options: ['Tengo…','Quisiera…','Soy…'], answer: 1 },
      { unit: '03 · Tata bahasa', title: 'Ser & estar: kata “to be”', time: '16 menit', category: 'Tata bahasa', words: [['soy','saya adalah (ser)','soy'],['estoy','saya sedang/berada (estar)','es-TOY'],['es','dia/itu adalah','es'],['está','dia/itu berada','es-TA'],['feliz','senang','fe-LEES'],['en Madrid','di Madrid','en ma-DRID']], grammar: 'Ser untuk identitas dan sifat yang relatif tetap (Soy estudiante). Estar untuk lokasi dan keadaan sementara (Estoy en casa, Estoy feliz).', example: 'Soy de Indonesia. (Saya berasal dari Indonesia.)\nEstoy en Madrid. (Saya sedang di Madrid.)', question: 'Kata kerja mana untuk menyatakan lokasi saat ini?', options: ['ser','estar','tener'], answer: 1 },
      { unit: '04 · Berani bicara', title: 'Arah & transportasi', time: '14 menit', category: 'Percakapan', words: [['¿dónde está…?','di mana…?','DON-de es-TA'],['a la derecha','di sebelah kanan','de-RE-cha'],['a la izquierda','di sebelah kiri','ees-KYER-da'],['todo recto','lurus terus','REK-to'],['la estación','stasiun','es-ta-SYON'],['cerca / lejos','dekat / jauh','SER-ka / LE-khos']], grammar: 'Gunakan ¿Dónde está…? untuk menanyakan lokasi. Tambahkan por favor agar terdengar ramah.', example: '¿Dónde está la estación, por favor?\nDi mana stasiun, tolong?', question: 'Apa arti “a la izquierda”?', options: ['Di sebelah kanan','Lurus terus','Di sebelah kiri'], answer: 2 },
      { unit: '05 · Cerita sehari-hari', title: 'Rutinitas & kata kerja kini', time: '18 menit', category: 'Tata bahasa', words: [['trabajar','bekerja','tra-ba-KHAR'],['estudiar','belajar','es-too-DYAR'],['comer','makan','ko-MER'],['vivir','tinggal/hidup','bee-BEER'],['todos los días','setiap hari','TO-dos los DEE-as'],['por la mañana','di pagi hari','por la ma-NYA-na']], grammar: 'Kata kerja berakhiran -ar/-er/-ir berubah sesuai subjek. Untuk yo: trabajar → trabajo; comer → como; vivir → vivo.', example: 'Trabajo por la mañana y estudio español.\n(Saya bekerja pagi hari dan belajar bahasa Spanyol.)', question: 'Bentuk “yo” dari estudiar adalah…', options: ['estudia','estudio','estudiamos'], answer: 1 }
    ]
  },
  fr: {
    name: 'Bahasa Prancis', native: 'Français', flag: '🇫🇷', level: 'A1–A2', accent: 'fr',
    lessons: [
      { unit: '01 · Fondasi', title: 'Salam & perkenalan', time: '10 menit', category: 'Kosakata', words: [['bonjour','halo / selamat siang','bon-ZHUR'],['bonsoir','selamat malam','bon-SWAR'],['salut','hai (santai)','sa-LU'],['je m’appelle…','nama saya…','zhuh ma-PEL'],['comment tu t’appelles ?','siapa namamu?','ko-MON tu ta-PEL'],['enchanté(e)','senang bertemu','on-shon-TE']], grammar: 'Je m’appelle + nama berarti “nama saya…”. Gunakan vous untuk situasi sopan dan tu untuk teman atau keluarga.', example: '— Bonjour ! Comment vous appelez-vous ?\n— Je m’appelle Léa. Enchantée !', question: 'Apa arti “Je m’appelle Léa”?', options: ['Nama saya Léa','Saya mencari Léa','Saya tinggal bersama Léa'], answer: 0 },
      { unit: '01 · Fondasi', title: 'Bunyi & alfabet Prancis', time: '13 menit', category: 'Pelafalan', words: [['bonjour','halo','bon-ZHUR'],['merci','terima kasih','mer-SEE'],['ou','bunyi “u”','u'],['u','bibir membulat, bunyi “ü”','ü'],['ch','seperti “sh”','sh'],['eau','seperti “o”','o']], grammar: 'Banyak konsonan akhir tidak dibaca. “Bonjour” berbunyi bon-zhuur; “petit” berbunyi puh-tee. Huruf u berbeda dari ou.', example: 'merci → mer-SEE · français → fron-SEH · eau → o', question: 'Gabungan “eau” biasanya berbunyi…', options: ['ai','o','u'], answer: 1 },
      { unit: '02 · Percakapan', title: 'Angka, hari & waktu', time: '13 menit', category: 'Kosakata', words: [['un, deux, trois','satu, dua, tiga','œ̃, duh, trwa'],['quatre, cinq','empat, lima','katr, sank'],['aujourd’hui','hari ini','o-zhoor-DWEE'],['demain','besok','duh-MAN'],['lundi','Senin','lœ̃-DEE'],['quelle heure est-il ?','jam berapa?','kel œr eh-TEEL']], grammar: 'Hari dan bulan dalam bahasa Prancis tidak menggunakan huruf kapital. Untuk bertanya waktu: Quelle heure est-il ?', example: '— Quelle heure est-il ?\n— Il est deux heures. (Pukul dua.)', question: 'Apa arti “demain”?', options: ['Kemarin','Besok','Hari ini'], answer: 1 },
      { unit: '02 · Percakapan', title: 'Pesan makanan', time: '15 menit', category: 'Percakapan', words: [['je voudrais…','saya ingin… (sopan)','zhuh voo-DREH'],['de l’eau','air','duh lo'],['le menu','menu','luh muh-NU'],['l’addition','tagihan','la-dee-SYON'],['s’il vous plaît','tolong','seel voo PLEH'],['c’est délicieux','ini lezat','seh deh-lee-SYUH']], grammar: 'Je voudrais + benda adalah cara sopan memesan. S’il vous plaît berarti “tolong” dan merci berarti “terima kasih”.', example: 'Je voudrais un café et de l’eau, s’il vous plaît.\n(Saya ingin kopi dan air, tolong.)', question: 'Cara sopan mengatakan “saya ingin…” adalah…', options: ['Je suis…','Je voudrais…','J’habite…'], answer: 1 },
      { unit: '03 · Tata bahasa', title: 'Être & avoir', time: '17 menit', category: 'Tata bahasa', words: [['je suis','saya adalah','zhuh swee'],['tu es','kamu adalah','tü eh'],['il / elle est','dia adalah','eel / el eh'],['j’ai','saya punya / saya berumur','zheh'],['nous sommes','kami adalah','no som'],['fatigué(e)','lelah','fa-tee-GEH']], grammar: 'Être berarti “adalah/berada”; avoir berarti “punya”. Umur memakai avoir: J’ai 20 ans (Saya berumur 20 tahun), bukan “saya adalah 20”.', example: 'Je suis étudiant(e). J’ai 20 ans.\n(Saya pelajar. Umur saya 20 tahun.)', question: 'Kata kerja apa yang digunakan untuk menyatakan umur?', options: ['être','avoir','aller'], answer: 1 },
      { unit: '04 · Berani bicara', title: 'Arah & transportasi', time: '14 menit', category: 'Percakapan', words: [['où est… ?','di mana…?','u eh'],['à droite','di sebelah kanan','a drwat'],['à gauche','di sebelah kiri','a gosh'],['tout droit','lurus terus','too drwa'],['la gare','stasiun','la gar'],['près / loin','dekat / jauh','preh / lwan']], grammar: 'Gunakan Où est… ? untuk satu tempat dan Où sont… ? untuk beberapa tempat. Merci menutup percakapan dengan sopan.', example: 'Où est la gare, s’il vous plaît ?\nDi mana stasiun, tolong?', question: 'Apa arti “à droite”?', options: ['Di sebelah kanan','Di sebelah kiri','Lurus terus'], answer: 0 },
      { unit: '05 · Cerita sehari-hari', title: 'Rutinitas & kata kerja kini', time: '18 menit', category: 'Tata bahasa', words: [['travailler','bekerja','tra-va-YEH'],['étudier','belajar','eh-tü-dyeh'],['manger','makan','mon-ZHEH'],['habiter','tinggal','a-bee-TEH'],['tous les jours','setiap hari','too leh zhoor'],['le matin','pagi hari','luh ma-TAN']], grammar: 'Untuk kata kerja reguler -er, hilangkan -er lalu tambahkan -e (je), -es (tu), -e (il/elle), -ons (nous). Contoh: parler → je parle.', example: 'Je travaille le matin et j’étudie le français.\n(Saya bekerja pagi hari dan belajar bahasa Prancis.)', question: 'Bentuk “je” dari parler adalah…', options: ['je parles','je parle','je parlons'], answer: 1 }
    ]
  }
};

let activeLanguage = 'es';
let activeCategory = 'Semua';
let searchTerm = '';
let activeLesson = null;
let quizAnswered = false;
const completed = readStore('lingo-orbit-completed', []);

function addMaterialsStyles() {
  if (document.querySelector('#materialsStyles')) return;
  const link = document.createElement('link');
  link.id = 'materialsStyles';
  link.rel = 'stylesheet';
  link.href = 'materials.css';
  document.head.append(link);
}

function addMaterialsNavigation() {
  const nav = document.querySelector('.main-nav');
  if (!nav || nav.querySelector('[href="#materi"]')) return;
  const link = document.createElement('a');
  link.className = 'nav-link';
  link.href = '#materi';
  link.innerHTML = '<span class="nav-icon">✎</span>Materi belajar';
  nav.append(link);
}

function insertMaterials() {
  if (document.querySelector('#materi')) return;
  const footer = document.querySelector('.footer');
  if (!footer) return;
  const section = document.createElement('section');
  section.className = 'materials-section';
  section.id = 'materi';
  section.innerHTML = `
    <div class="materials-heading"><div><p class="eyebrow">KELAS LENGKAP · DARI DASAR SAMPAI PRAKTIS</p><h2>Ruang materi <span>✦</span></h2><p class="materials-intro">Pelajari kosakata, pelafalan, tata bahasa, dan percakapan nyata—selangkah demi selangkah.</p></div><div class="material-level"><span>JALUR BELAJAR</span><strong>Dasar → Menengah</strong></div></div>
    <div class="materials-toolbar"><div class="language-switch" role="tablist" aria-label="Pilih bahasa"><button class="language-tab selected" data-language="es" role="tab" aria-selected="true">🇪🇸 <span>Español</span></button><button class="language-tab" data-language="fr" role="tab" aria-selected="false">🇫🇷 <span>Français</span></button></div><label class="lesson-search"><span>⌕</span><input id="lessonSearch" type="search" placeholder="Cari materi…" aria-label="Cari materi"></label></div>
    <div class="material-filters" aria-label="Filter topik">${['Semua','Kosakata','Pelafalan','Tata bahasa','Percakapan'].map((name, i) => `<button class="filter-chip${i === 0 ? ' selected' : ''}" data-category="${name}">${name}</button>`).join('')}</div>
    <div class="curriculum-summary"><div><span class="curriculum-flag">🇪🇸</span><span><strong id="curriculumName">Bahasa Spanyol</strong><small id="curriculumDetail">6 pelajaran · A1–A2</small></span></div><div class="curriculum-progress"><span><b id="completedCount">0</b> / 6 selesai</span><div class="curriculum-track"><i id="curriculumBar"></i></div></div></div>
    <div class="lesson-grid" id="lessonGrid"></div>
    <div class="materials-note"><span>✧</span><p><strong>Tips belajar:</strong> ucapkan setiap kata dengan lantang, coba ingat tanpa melihat terjemahan, lalu jawab kuis untuk menyimpan progress di perangkat ini.</p></div>`;
  footer.before(section);
  const dialog = document.createElement('dialog');
  dialog.className = 'study-dialog';
  dialog.id = 'studyDialog';
  dialog.setAttribute('aria-labelledby', 'studyTitle');
  dialog.innerHTML = '<button class="study-close" type="button" aria-label="Tutup">×</button><div id="studyContent"></div>';
  document.body.append(dialog);
}

function renderLessons() {
  const track = curriculum[activeLanguage];
  const grid = document.querySelector('#lessonGrid');
  if (!grid) return;
  const filtered = track.lessons.map((lesson, index) => ({ lesson, index })).filter(({ lesson }) => {
    const matchesCategory = activeCategory === 'Semua' || lesson.category === activeCategory;
    const haystack = `${lesson.title} ${lesson.unit} ${lesson.category} ${lesson.words.map(word => word.join(' ')).join(' ')}`.toLowerCase();
    return matchesCategory && haystack.includes(searchTerm.toLowerCase());
  });
  document.querySelector('#curriculumName').textContent = track.name;
  document.querySelector('#curriculumDetail').textContent = `${track.lessons.length} pelajaran · ${track.level}`;
  document.querySelector('.curriculum-flag').textContent = track.flag;
  const count = track.lessons.filter((_, index) => completed.includes(`${activeLanguage}-${index}`)).length;
  document.querySelector('#completedCount').textContent = count;
  document.querySelector('.curriculum-progress > span').innerHTML = `<b id="completedCount">${count}</b> / ${track.lessons.length} selesai`;
  document.querySelector('#curriculumBar').style.width = `${count / track.lessons.length * 100}%`;
  grid.innerHTML = filtered.length ? filtered.map(({ lesson, index }) => {
    const isComplete = completed.includes(`${activeLanguage}-${index}`);
    return `<article class="material-card ${track.accent}${isComplete ? ' is-complete' : ''}"><div class="material-card-top"><span class="material-unit">${lesson.unit}</span><span class="material-duration">◷ ${lesson.time}</span></div><div class="material-card-icon">${lesson.category === 'Tata bahasa' ? '⌘' : lesson.category === 'Percakapan' ? '☏' : lesson.category === 'Pelafalan' ? '♫' : 'Aa'}</div><h3>${lesson.title}</h3><div class="material-card-meta"><span>${lesson.category}</span><span>${isComplete ? '✓ Selesai' : 'Pelajaran ' + String(index + 1).padStart(2, '0')}</span></div><button class="open-material" data-index="${index}">${isComplete ? 'Ulangi materi' : 'Mulai belajar'} <span>→</span></button></article>`;
  }).join('') : '<div class="materials-empty">Materi tidak ditemukan. Coba kata kunci atau topik lain.</div>';
  grid.querySelectorAll('.open-material').forEach(button => button.addEventListener('click', () => openStudy(Number(button.dataset.index))));
}

function openStudy(index) {
  activeLesson = { language: activeLanguage, index, lesson: curriculum[activeLanguage].lessons[index] };
  quizAnswered = false;
  renderStudy();
  document.querySelector('#studyDialog').showModal();
}

function renderStudy(showQuiz = false) {
  const { language, index, lesson } = activeLesson;
  const track = curriculum[language];
  const content = document.querySelector('#studyContent');
  content.innerHTML = `<div class="study-kicker">${track.flag} ${track.name} <span>·</span> ${lesson.unit} <span>·</span> ${lesson.time}</div><h2 id="studyTitle">${lesson.title}</h2><p class="study-lead">Pelajari materi di bawah, ucapkan contohnya, lalu jawab satu pertanyaan singkat.</p><div class="study-block"><div class="study-block-title"><span>01</span><div><strong>Kosakata & pelafalan</strong><small>Tekan 🔊 untuk berlatih mandiri</small></div></div><div class="vocabulary-list">${lesson.words.map(([word, meaning, sound]) => `<div class="vocabulary-row"><strong>${word}</strong><span>${meaning}</span><em>${sound}</em><button class="speak-word" type="button" aria-label="Dengar ${word}" data-word="${word}">🔊</button></div>`).join('')}</div></div><div class="study-block grammar-block"><div class="study-block-title"><span>02</span><div><strong>Pola penting</strong><small>${lesson.category}</small></div></div><p>${lesson.grammar}</p><pre class="study-example">${lesson.example}</pre></div>${showQuiz ? renderQuiz(lesson, index) : '<button class="begin-quiz" id="beginQuiz">Saya siap kuis <span>→</span></button>'}`;
  content.querySelectorAll('.speak-word').forEach(button => button.addEventListener('click', () => speak(button.dataset.word, language)));
  content.querySelector('#beginQuiz')?.addEventListener('click', () => renderStudy(true));
  content.querySelectorAll('[name="lesson-answer"]').forEach(input => input.addEventListener('change', () => checkAnswer(Number(input.value))));
  content.querySelector('#nextLesson')?.addEventListener('click', () => {
    document.querySelector('#studyDialog').close();
    renderLessons();
    showToast('Pelajaran selesai! Progress belajarmu sudah tersimpan. ✨');
  });
}

function renderQuiz(lesson, index) {
  const alreadyDone = completed.includes(`${activeLanguage}-${index}`);
  return `<div class="study-block quiz-block"><div class="study-block-title"><span>03</span><div><strong>Cek pemahaman</strong><small>${alreadyDone ? 'Ulangi kapan saja untuk mengingat' : 'Jawab dengan memilih satu pilihan'}</small></div></div><p class="quiz-question">${lesson.question}</p><div class="quiz-options">${lesson.options.map((option, i) => `<label class="quiz-option"><input type="radio" name="lesson-answer" value="${i}"><span>${option}</span></label>`).join('')}</div><div class="quiz-feedback" id="quizFeedback" aria-live="polite"></div><button class="begin-quiz next-lesson" id="nextLesson" hidden>${alreadyDone ? 'Kembali ke materi' : 'Simpan & selesai'} <span>✓</span></button></div>`;
}

function checkAnswer(choice) {
  if (quizAnswered) return;
  const { language, index, lesson } = activeLesson;
  const feedback = document.querySelector('#quizFeedback');
  const next = document.querySelector('#nextLesson');
  if (choice === lesson.answer) {
    quizAnswered = true;
    const key = `${language}-${index}`;
    if (!completed.includes(key)) {
      completed.push(key);
      writeStore('lingo-orbit-completed', completed);
    }
    feedback.className = 'quiz-feedback correct';
    feedback.textContent = `¡Excelente! / Excellent ! Jawaban benar: ${lesson.options[lesson.answer]}. Progress tersimpan.`;
    next.hidden = false;
  } else {
    feedback.className = 'quiz-feedback incorrect';
    feedback.textContent = 'Belum tepat. Tinjau kembali pola dan kosakata, lalu coba lagi.';
    document.querySelectorAll('[name="lesson-answer"]').forEach(input => { if (Number(input.value) === choice) input.checked = false; });
  }
}

function speak(word, language) {
  if (!('speechSynthesis' in window)) {
    showToast('Audio tidak didukung browser ini. Gunakan panduan pelafalan yang tertulis.');
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = language === 'es' ? 'es-ES' : 'fr-FR';
  utterance.rate = 0.82;
  window.speechSynthesis.speak(utterance);
}

function initMaterials() {
  addMaterialsStyles();
  addMaterialsNavigation();
  insertMaterials();
  renderLessons();
  document.querySelectorAll('.language-tab').forEach(button => button.addEventListener('click', () => {
    activeLanguage = button.dataset.language;
    document.querySelectorAll('.language-tab').forEach(tab => {
      const selected = tab === button;
      tab.classList.toggle('selected', selected);
      tab.setAttribute('aria-selected', String(selected));
    });
    renderLessons();
  }));
  document.querySelectorAll('.filter-chip').forEach(button => button.addEventListener('click', () => {
    activeCategory = button.dataset.category;
    document.querySelectorAll('.filter-chip').forEach(chip => chip.classList.toggle('selected', chip === button));
    renderLessons();
  }));
  document.querySelector('#lessonSearch').addEventListener('input', event => {
    searchTerm = event.target.value.trim();
    renderLessons();
  });
  document.querySelector('.study-close').addEventListener('click', () => document.querySelector('#studyDialog').close());
  document.querySelector('#studyDialog').addEventListener('click', event => {
    if (event.target === event.currentTarget) event.currentTarget.close();
  });
}

const themeToggle = document.querySelector('#themeToggle');
function setTheme(sakura) {
  document.body.classList.toggle('sakura-theme', sakura);
  if (themeToggle) themeToggle.innerHTML = `${sakura ? '🌌' : '🌸'}<span class="theme-label">Tema ${sakura ? 'Luar Angkasa' : 'Sakura'}</span>`;
  try { localStorage.setItem('lingo-orbit-theme', sakura ? 'sakura' : 'space'); } catch { /* Storage may be disabled. */ }
}
let savedTheme = 'space';
try { savedTheme = localStorage.getItem('lingo-orbit-theme') || 'space'; } catch { /* Storage may be disabled. */ }
setTheme(savedTheme === 'sakura');
themeToggle?.addEventListener('click', () => setTheme(!document.body.classList.contains('sakura-theme')));

function openLesson(title, text = 'Pelajaranmu sudah siap. Ayo lanjutkan perjalanan bahasamu!') {
  const dialog = document.querySelector('#lessonDialog');
  if (!dialog) return showToast(`${title} — ${text}`);
  document.querySelector('#dialogTitle').textContent = title;
  document.querySelector('#dialogText').textContent = text;
  dialog.showModal();
}

document.querySelector('#continueLesson')?.addEventListener('click', () => openLesson('¡Hola! Percakapan sehari-hari', '🇪🇸 Spanyol · Pelajaran 4 dari 8 · sekitar 12 menit. ¡Vamos!'));
document.querySelectorAll('.course-button').forEach(button => button.addEventListener('click', () => {
  const language = button.dataset.course;
  const track = language === 'Spanyol' ? 'es' : 'fr';
  activeLanguage = track;
  document.querySelectorAll('.language-tab').forEach(tab => {
    tab.classList.toggle('selected', tab.dataset.language === track);
    tab.setAttribute('aria-selected', String(tab.dataset.language === track));
  });
  activeCategory = 'Semua';
  document.querySelectorAll('.filter-chip').forEach(chip => chip.classList.toggle('selected', chip.dataset.category === 'Semua'));
  renderLessons();
  document.querySelector('#materi')?.scrollIntoView({ behavior: 'smooth' });
  showToast(`Kurikulum ${curriculum[track].name} siap dipelajari. Pilih satu materi untuk mulai!`);
}));
document.querySelectorAll('.lesson-item').forEach(item => item.addEventListener('click', () => {
  if (item.classList.contains('completed')) return showToast(`Hebat! “${item.dataset.lesson}” sudah selesai. Coba ulangi untuk mengingat lebih baik.`);
  openLesson(item.dataset.lesson, 'Latihan singkat untuk menjaga streak-mu tetap menyala. Siap mendapatkan XP hari ini?');
}));
document.querySelector('#dialogClose')?.addEventListener('click', () => document.querySelector('#lessonDialog').close());
document.querySelector('#dialogCancel')?.addEventListener('click', () => document.querySelector('#lessonDialog').close());
document.querySelector('#dialogStart')?.addEventListener('click', () => {
  const title = document.querySelector('#dialogTitle').textContent;
  document.querySelector('#lessonDialog').close();
  showToast(`¡Muy bien! Pelajaran “${title}” dimulai. Semangat belajar!`);
});
document.querySelector('#dailyGoal')?.addEventListener('click', () => showToast('Target harianmu: 20 menit belajar. Kamu pasti bisa!'));
document.querySelector('#periodButton')?.addEventListener('click', event => {
  const button = event.currentTarget;
  const periods = ['Minggu ini', 'Bulan ini', 'Tahun ini'];
  const next = (periods.indexOf(button.firstChild.textContent.trim()) + 1) % periods.length;
  button.firstChild.textContent = periods[next] + ' ';
  showToast(`Menampilkan ringkasan ${periods[next].toLowerCase()}.`);
});
document.querySelector('#allCourses')?.addEventListener('click', event => {
  event.preventDefault();
  document.querySelector('#materi')?.scrollIntoView({ behavior: 'smooth' });
});
document.querySelector('.tiny-add')?.addEventListener('click', () => showToast('Bahasa baru segera hadir! Untuk sekarang, selamat menjelajahi Spanyol dan Prancis.'));
document.querySelector('#profileButton')?.addEventListener('click', () => showToast('Profil Alexandra Putri · Penjelajah bahasa · 1.840 XP'));
document.querySelector('#menuButton')?.addEventListener('click', () => document.querySelector('#sidebar').classList.toggle('open'));
document.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', () => {
  document.querySelectorAll('.nav-link').forEach(item => item.classList.remove('active'));
  link.classList.add('active');
  document.querySelector('#sidebar')?.classList.remove('open');
}));
document.querySelector('.notification')?.addEventListener('click', () => showToast('Kamu sudah membaca semua notifikasi. Tetap semangat belajar!'));
document.querySelector('.top-avatar')?.addEventListener('click', () => showToast('Profil Alexandra Putri · Penjelajah bahasa'));

initMaterials();
