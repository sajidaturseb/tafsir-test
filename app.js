(() => {
  'use strict';

  const russianSurahs = new Set(['fatiha', 'nas', 'falaq', 'ikhlas', 'masad', 'nasr', 'kafirun', 'kawthar', 'maun', 'quraysh', 'fil', 'humaza', 'asr', 'takathur', 'qaria', 'adiyat', 'zalzala', 'bayyina', 'qadr', 'alaq', 'tin', 'sharh', 'duha', 'layl', 'shams', 'balad', 'fajr', 'ghashiya', 'ala', 'tariq', 'buruj', 'inshiqaq', 'mutaffifin', 'infitar', 'takwir', 'abasa', 'naziat', 'naba']);
  const directSura = document.body.dataset.sura;
  if (directSura && russianSurahs.has(directSura) && new URLSearchParams(location.search).get('lang') === 'ru') {
    const fullLesson = new URL('index.html', location.href);
    fullLesson.search = location.search;
    fullLesson.searchParams.set('sura', directSura);
    location.replace(fullLesson.href);
    return;
  }

  const isRussianLesson = (!document.body.dataset.sura || russianSurahs.has(document.body.dataset.sura)) && new URLSearchParams(location.search).get('lang') === 'ru';
  const tr = (tt, ru) => isRussianLesson ? ru : tt;
  const surahs = Array.isArray(window.SURAH_DATA)
    ? [...window.SURAH_DATA].sort((a, b) => a.order - b.order) : [];
  const originalTitles = new Map(surahs.map(item => [item.slug, item.title]));
  if (isRussianLesson) {
    for (const [slug, data] of Object.entries({
      fatiha: window.FATIHA_RU_DATA,
      nas: window.NAS_RU_DATA,
      falaq: window.FALAQ_RU_DATA,
      ikhlas: window.IKHLAS_RU_DATA,
      masad: window.MASAD_RU_DATA,
      nasr: window.NASR_RU_DATA,
      kafirun: window.KAFIRUN_RU_DATA,
      kawthar: window.KAWTHAR_RU_DATA,
      maun: window.MAUN_RU_DATA,
      quraysh: window.QURAYSH_RU_DATA,
      fil: window.FIL_RU_DATA,
      humaza: window.HUMAZA_RU_DATA,
      asr: window.ASR_RU_DATA,
      takathur: window.TAKATHUR_RU_DATA,
      qaria: window.QARIA_RU_DATA,
      adiyat: window.ADIYAT_RU_DATA,
      zalzala: window.ZALZALA_RU_DATA,
      bayyina: window.BAYYINA_RU_DATA,
      qadr: window.QADR_RU_DATA,
      alaq: window.ALAQ_RU_DATA,
      tin: window.TIN_RU_DATA,
      sharh: window.SHARH_RU_DATA,
      duha: window.DUHA_RU_DATA,
      layl: window.LAYL_RU_DATA,
      shams: window.SHAMS_RU_DATA,
      balad: window.BALAD_RU_DATA,
      fajr: window.FAJR_RU_DATA,
      ghashiya: window.GHASHIYA_RU_DATA,
      ala: window.ALA_RU_DATA,
      tariq: window.TARIQ_RU_DATA,
      buruj: window.BURUJ_RU_DATA,
      inshiqaq: window.INSHIQAQ_RU_DATA,
      mutaffifin: window.MUTAFFIFIN_RU_DATA,
      infitar: window.INFITAR_RU_DATA,
      takwir: window.TAKWIR_RU_DATA,
      abasa: window.ABASA_RU_DATA,
      naziat: window.NAZIAT_RU_DATA,
      naba: window.NABA_RU_DATA
    })) {
      const item = surahs.find(candidate => candidate.slug === slug);
      if (item && data) Object.assign(item, data);
    }
  }
  const bySlug = new Map(surahs.map(item => [item.slug, item]));
  const tafsirFiles = {
    fatiha: 'fatiha-tafsir.md',
    mursalat: 'mursalat-tafsir.md',
    'insan-1': 'insan-1-tafsir.md',
    'insan-2': 'insan-2-tafsir.md',
    'insan-3': 'insan-3-tafsir.md',
    'qiyamah-1': 'qiyamah-1-tafsir.md',
    'qiyamah-2': 'qiyamah-2-tafsir.md',
    'mulk-1': 'mulk-1-tafsir.md',
    'mulk-2': 'mulk-2-tafsir.md',
    'mulk-3': 'mulk-3-tafsir.md',
    'mulk-4': 'mulk-4-tafsir.md',
    'qalam-1': 'qalam-1-tafsir.md',
    'qalam-2': 'qalam-2-tafsir.md',
    'qalam-3': 'qalam-3-tafsir.md',
    'qalam-4': 'qalam-4-tafsir.md',
    'haqqa-1': 'haqqa-1-tafsir.md',
    'haqqa-2': 'haqqa-2-tafsir.md',
    'haqqa-3': 'haqqa-3-tafsir.md',
    'haqqa-4': 'haqqa-4-tafsir.md',
    'maarij-1': 'maarij-1-tafsir.md',
    'maarij-2': 'maarij-2-tafsir.md',
    'maarij-3': 'maarij-3-tafsir.md',
    'nuh-1': 'nuh-1-tafsir.md',
    'nuh-2': 'nuh-2-tafsir.md',
    'nuh-3': 'nuh-3-tafsir.md',
    'jinn-1': 'jinn-1-tafsir.md',
    'jinn-2': 'jinn-2-tafsir.md',
    'jinn-3': 'jinn-3-tafsir.md',
    'jinn-4': 'jinn-4-tafsir.md',
    'muzzammil-1': 'muzzammil-1-tafsir.md',
    'muzzammil-2': 'muzzammil-2-tafsir.md',
    'muzzammil-3': 'muzzammil-3-tafsir.md',
    'muddaththir-1': 'muddaththir-1-tafsir.md',
    'muddaththir-2': 'muddaththir-2-tafsir.md',
    'muddaththir-3': 'muddaththir-3-tafsir.md',
    nas: 'nas-tafsir.md',
    ikhlas: 'ikhlas-tafsir.md',
    falaq: 'falaq-tafsir.md',
    naba: 'naba-tafsir.md',
    alaq: 'alaq-tafsir.md',
    masad: 'masad-tafsir.md', nasr: 'nasr-tafsir.md',
    kafirun: 'kafirun-tafsir.md', kawthar: 'kawthar-tafsir.md',
    maun: 'maun-tafsir.md', quraysh: 'quraysh-tafsir.md',
    fil: 'fil-tafsir.md', humaza: 'humaza-tafsir.md',
    asr: 'asr-tafsir.md', takathur: 'takathur-tafsir.md',
    qaria: 'qaria-tafsir.md', adiyat: 'adiyat-tafsir.md',
    zalzala: 'zalzala-tafsir.md', bayyina: 'bayyina-tafsir.md',
    qadr: 'qadr-tafsir.md', sharh: 'sharh-tafsir.md',
    duha: 'duha-tafsir.md', layl: 'layl-tafsir.md',
    shams: 'shams-tafsir.md', balad: 'balad-tafsir.md',
    fajr: 'fajr-tafsir.md', ghashiya: 'ghashiya-tafsir.md',
    ala: 'ala-tafsir.md', tariq: 'tariq-tafsir.md',
    buruj: 'buruj-tafsir.md', takwir: 'takwir-tafsir.md',
    abasa: 'abasa-tafsir.md',
    tin: 'tin-tafsir.md', naziat: 'naziat-tafsir.md',
    infitar: 'infitar-tafsir.md', mutaffifin: 'mutaffifin-tafsir.md',
    inshiqaq: 'inshiqaq-tafsir.md'
  };
  const tafsirVerseCounts = {
    fatiha: 7, mursalat: 50, nas: 6, ikhlas: 4, falaq: 5, naba: 40, alaq: 19,
    'insan-1': 10, 'insan-2': 12, 'insan-3': 9,
    'qiyamah-1': 19, 'qiyamah-2': 21,
    'mulk-1': 7, 'mulk-2': 8, 'mulk-3': 8, 'mulk-4': 7,
    'qalam-1': 16,
    'qalam-2': 16,
    'qalam-3': 10,
    'qalam-4': 10,
    'haqqa-1': 12,
    'haqqa-2': 12,
    'haqqa-3': 13,
    'haqqa-4': 15,
    'maarij-1': 18,
    'maarij-2': 17,
    'maarij-3': 9,
    'nuh-1': 10,
    'nuh-2': 10,
    'nuh-3': 8,
    'jinn-1': 7,
    'jinn-2': 7,
    'jinn-3': 7,
    'jinn-4': 7,
    'muzzammil-1': 10,
    'muzzammil-2': 9,
    'muzzammil-3': 1,
    'muddaththir-1': 16,
    'muddaththir-2': 22,
    'muddaththir-3': 18,
    masad: 5, nasr: 3, kafirun: 6, kawthar: 3, maun: 7, quraysh: 4,
    fil: 5, humaza: 9, asr: 3, takathur: 8, qaria: 11, adiyat: 11,
    zalzala: 8, bayyina: 8, qadr: 5, sharh: 8, duha: 11, layl: 21,
    shams: 15, balad: 20, fajr: 30, ghashiya: 26, ala: 19,
    tariq: 17, buruj: 22, takwir: 29, abasa: 42, tin: 8, naziat: 46,
    infitar: 19, mutaffifin: 36, inshiqaq: 25
  };
  const params = new URLSearchParams(location.search);
  const requestedSlug = document.body.dataset.sura || params.get('sura');
  let current = bySlug.get(requestedSlug) || surahs[0];
  let reviewIndex = 0;
  let quizIndex = 0;
  let quizAnswers = [];
  let openText = '';
  let answerChecked = false;
  let startedAt = 0;
  let attemptId = '';
  let sent = false;
  let sending = false;
  const resultsEndpoint = 'https://kxwhwmxzmtvueksyayvz.supabase.co/functions/v1/submit-tafsir-quiz';

  const $ = id => document.getElementById(id);
  if ((!document.body.dataset.sura || russianSurahs.has(document.body.dataset.sura)) && !document.getElementById('languageTt')) {
    const nav = document.createElement('nav');
    nav.setAttribute('aria-label', 'Язык урока');
    nav.style.cssText = 'display:flex;gap:6px;justify-content:center;flex-wrap:wrap;padding:10px;background:#fff8e8;border:1px solid #e4cb91;border-radius:12px;margin:12px auto;max-width:1180px';
    for (const [lang, label] of [['tt', 'Татарча'], ['ru', 'Русский']]) {
      const link = document.createElement('a');
      const url = new URL(location.href);
      if (lang === 'ru') url.searchParams.set('lang', 'ru'); else url.searchParams.delete('lang');
      link.href = url.toString();
      link.id = lang === 'ru' ? 'languageRu' : 'languageTt';
      link.textContent = label;
      link.style.cssText = 'display:inline-block;padding:8px 16px;border-radius:9px;color:#17332d;font-weight:800;text-decoration:none;background:' + ((lang === 'ru') === isRussianLesson ? '#edc768' : 'white');
      if ((lang === 'ru') === isRussianLesson) link.setAttribute('aria-current', 'page');
      nav.append(link);
    }
    document.querySelector('.topbar')?.after(nav);
  }
  if (isRussianLesson) document.documentElement.lang = 'ru';
  function fillGroupSelect(id, placeholder) {
    const select = $(id);
    select.add(new Option(placeholder, ''));
    const addBlock = (label, count, prefix = label) => {
      const block = document.createElement('optgroup');
      block.label = label;
      for (let number = 1; number <= count; number++) {
        const value = `${prefix} — ${number} группа`;
        block.append(new Option(value, value));
      }
      select.add(block);
    };
    addBlock('Онлайн 1 курс — татарча', 24, 'Онлайн 1 курс, татар'); addBlock('Онлайн 1 курс — русский', 5, 'Онлайн 1 курс, рус'); for (let course = 1; course <= 4; course++) {
      addBlock(`${course} курс`, 8);

    }
    for (const direction of ['Дагват', 'Мәгърифәт', 'Остазлар']) {
      addBlock(`${direction}, 1 курс`, 3);
    }
    addBlock('Коръән уку мәктәбе', 10);
  }
  const screens = ['home', 'intro', 'review', 'identity', 'quiz', 'result'];
  const stageNames = isRussianLesson ? {
    intro: 'Знакомство с уроком',
    review: 'Повторение по вопросам',
    identity: 'Данные ученика',
    quiz: 'Проверка знаний',
    result: 'Работа завершена'
  } : {
    intro: 'Дәрес белән танышу',
    review: 'Сораулар аша кабатлау',
    identity: 'Укучы турында мәгълүмат',
    quiz: 'Белемне тикшерү',
    result: 'Эш тәмамланды'
  };
  const stageNumbers = {intro: 1, review: 2, identity: 3, quiz: 4, result: 5};

  function show(id) {
    screens.forEach(screen => $(screen).classList.toggle('hidden', screen !== id));
    const staged = id !== 'home';
    $('stagebar').classList.toggle('hidden', !staged);
    if (staged) {
      const number = stageNumbers[id];
      $('stageName').textContent = stageNames[id];
      $('stageCount').textContent = `${number} / 5`;
      $('stageProgress').style.width = `${number * 20}%`;
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  }

  function renderHome() {
    const list = document.querySelector('.surah-list');
    list.innerHTML = surahs.map(item => `
      <a class="surah-card" href="${isRussianLesson && russianSurahs.has(item.slug) ? `index.html?sura=${encodeURIComponent(item.slug)}&lang=ru` : `surah-${encodeURIComponent(item.slug)}.html`}">
        <span class="num">${item.lessonLabel || item.order}</span>
        <span><strong>${item.title}</strong><span>${item.subtitle}</span></span>
        <span class="go">${tr('Ачарга', 'Открыть')}</span>
      </a>`).join('');
    $('teacherSurah').innerHTML = surahs.map(item =>
      `<option value="${item.slug}">${item.lessonLabel || item.order}. ${item.title}</option>`
    ).join('');
    $('teacherSurah').value = current.slug;
  }

  function applyCurrentSurah() {
    document.title = tr(`${current.title} буенча белемне тикшерү`, `${current.title} — урок и проверка знаний`);
    $('coursePill').textContent = current.title.toUpperCase();
    document.querySelector('#intro h1').textContent = current.title;
    document.querySelector('#intro .lead').textContent = current.subtitle;
    document.querySelector('#intro .summary').textContent = tafsirFiles[current.slug]
      ? tr(`Башта сүрәнең ${tafsirVerseCounts[current.slug]} аяте буенча мәгънә һәм аңлатманы укыгыз. Аннары сораулар аша кабатлап, тестны үтегез.`, `Сначала прочитайте смысл и пояснения к ${tafsirVerseCounts[current.slug]} аятам суры. Затем повторите изученное по вопросам и пройдите тест.`)
      : `Бу эштә башта ${current.questions.length} сорау аша сүрәне кабатлыйсыз һәм әзер җавап белән үз фикерегезне чагыштырасыз. Аннары исемегезне язып, группагызны сайлап, тестны үтисез.`;
    $('startReviewBtn').textContent = tafsirFiles[current.slug] ? tr('Сорауларга күчәргә', 'Перейти к вопросам') : tr('Кабатлауны башларга', 'Начать повторение');
    loadTafsir();
  }

  async function loadTafsir() {
    const host = $('tafsirText');
    if (!host) return;
    const file = isRussianLesson ? `${current.slug}-tafsir-ru.md` : tafsirFiles[current.slug];
    host.classList.toggle('hidden', !file);
    if (!file) return;
    host.textContent = tr('Сүрә аңлатмасы йөкләнә…', 'Загружается пояснение к суре…');
    try {
      const bundledText = isRussianLesson && window.TAFSIR30_RU_TEXT?.[current.slug];
      if (bundledText) { renderTafsir(bundledText, host); return; }
      const response = await fetch(`${file}?v=ru30-20261209`);
      if (!response.ok) throw new Error('tafsir_unavailable');
      renderTafsir(await response.text(), host);
    } catch {
      host.textContent = tr('Аңлатманы йөкләп булмады. Битне яңартып карагыз.', 'Не удалось загрузить пояснение. Обновите страницу.');
    }
  }

  function renderTafsir(markdown, host) {
    host.replaceChildren();
    let section = host;
    let ayah = null;
    for (const raw of markdown.split(/\r?\n/)) {
      const line = raw.trim();
      if (!line || line.startsWith('# ')) continue;
      if (line.startsWith('## ')) {
        const sources = line === '## Чыганаклар';
        section = document.createElement('section');
        section.className = sources ? 'tafsir-sources' : 'tafsir-section';
        const heading = document.createElement('h2');
        heading.textContent = line.slice(3);
        section.append(heading);
        host.append(section);
        ayah = null;
      } else if (line.startsWith('### ')) {
        ayah = document.createElement('article');
        ayah.className = 'ayah-card';
        const heading = document.createElement('h3');
        heading.textContent = line.slice(4);
        ayah.append(heading);
        section.append(ayah);
      } else {
        const paragraph = document.createElement('p');
        const match = line.match(/^\*\*(Мәгънәсе|Текст һәм мәгънә|Аңлатма|Смысл|Пояснение):\*\*\s*(.*)$/);
        if (match) {
          const label = document.createElement('strong');
          label.textContent = `${match[1]}: `;
          paragraph.append(label, document.createTextNode(match[2]));
        } else {
          paragraph.textContent = line;
        }
        (ayah || section).append(paragraph);
      }
    }
  }

  function lessonUrl() {
    const url = new URL(isRussianLesson && russianSurahs.has($('teacherSurah').value) ? 'index.html' : `surah-${encodeURIComponent($('teacherSurah').value)}.html`, document.baseURI);
    if (isRussianLesson && russianSurahs.has($('teacherSurah').value)) url.searchParams.set('sura', $('teacherSurah').value);
    const group = $('teacherGroup').value.trim();
    if (group) url.searchParams.set('group', group);
    if (isRussianLesson && russianSurahs.has($('teacherSurah').value)) url.searchParams.set('lang', 'ru');
    return url.toString();
  }

  function answerWithExplanation(item) {
    const answer = String(item.o[item.a] || '').trim();
    const explanation = String(item.basis || '').trim();
    if (!explanation) return answer;
    return `${answer}${/[.!?؟]$/.test(answer) ? ' ' : '. '}${explanation}`;
  }

  function renderReview() {
    const review = current.review || current.questions;
    const item = review[reviewIndex];
    $('reviewCounter').textContent = `${reviewIndex + 1} / ${review.length}`;
    $('reviewQuestion').textContent = `${reviewIndex + 1}. ${item.q}`;
    $('reviewAnswerText').textContent = item.a && typeof item.a === 'string'
      ? item.a : answerWithExplanation(item);
    $('reviewAnswer').classList.add('hidden');
    $('showAnswerBtn').classList.remove('hidden');
    $('nextReviewBtn').classList.add('hidden');
    $('nextReviewBtn').textContent = reviewIndex === review.length - 1 ? tr('Тестка әзерләнергә', 'Перейти к тесту') : tr('Киләсе сорау', 'Следующий вопрос');
  }

  function renderQuiz() {
    const isOpen = quizIndex === current.questions.length;
    answerChecked = false;
    $('quizError').classList.add('hidden');
    $('quizFeedback').classList.add('hidden');
    $('quizEyebrow').textContent = isOpen
      ? tr((current.slug === 'mursalat' ? 'Уйлану · Соңгы ачык сорау' : 'Гамәл · Соңгы ачык сорау'), 'Размышление · Открытый вопрос')
      : tr(`Белем · ${quizIndex + 1} нче сорау`, `Знание · вопрос ${quizIndex + 1}`);
    $('quizOptions').classList.toggle('hidden', isOpen);
    $('openWrap').classList.toggle('hidden', !isOpen);
    $('nextQuizBtn').textContent = isOpen ? tr('Нәтиҗәне карарга', 'Посмотреть результат') : tr('Тикшерергә', 'Проверить');
    if (isOpen) {
      $('quizQuestion').textContent = current.open;
      $('openAnswer').value = openText;
      $('openAnswer').placeholder = isRussianLesson
        ? 'Напишите своими словами, чему научила вас сура…'
        : (current.slug === 'mursalat'
          ? 'Сүрәдән алган гыйбрәтегезне үз сүзләрегез белән языгыз...'
          : 'Күркәм гамәл турында җавабыгыз...');
      return;
    }
    const item = current.questions[quizIndex];
    const letters = isRussianLesson ? ['А', 'Б', 'В'] : ['А', 'Ә', 'Б'];
    $('quizQuestion').textContent = item.q;
    $('quizOptions').innerHTML = item.o.map((option, index) => `
      <label class="option">
        <input type="radio" name="choice" value="${index}">
        <span class="letter">${letters[index]}</span><span>${option}</span>
      </label>`).join('');
  }

  function finish() {
    const correct = current.questions.reduce((sum, item, index) => sum + (quizAnswers[index] === item.a ? 1 : 0), 0);
    const mistakes = current.questions.length - correct;
    $('scoreText').textContent = `${correct} / ${current.questions.length}`;
    $('mistakeText').textContent = mistakes;
    $('resultText').textContent = tr(`${$('studentName').value.trim()} · ${$('studentGroup').value.trim()}. Нәтиҗә һәм ачык җавап бу биттә күрсәтелә.`, `${$('studentName').value.trim()} · ${$('studentGroup').value.trim()}. Результат и открытый ответ показаны на этой странице.`);
    $('openPreview').textContent = openText;
    $('sendResultBtn').disabled = false;
    $('sendResultBtn').classList.add('hidden');
    $('sendInstruction').textContent = '';
    $('sendInstruction').classList.add('hidden');
    $('resultSendNote').textContent = '';
    show('result');
    void sendResult();
  }

  renderHome();
  applyCurrentSurah();
  if (!requestedSlug || !bySlug.has(requestedSlug)) $('coursePill').textContent = tr(`${surahs.length} ДӘРЕС`, `${surahs.length} УРОКОВ`);
  fillGroupSelect('teacherGroup', tr('Группу выберет ученик', 'Группу выберет ученик'));
  fillGroupSelect('studentGroup', 'Выберите группу');
  const presetGroup = params.get('group') || '';
  if ([...$('studentGroup').options].some(option => option.value === presetGroup && presetGroup)) {
    $('studentGroup').value = presetGroup;
  }

  $('copyLinkBtn').addEventListener('click', () => {
    const link = lessonUrl();
    $('teacherLink').value = link;
    $('teacherLink').classList.remove('hidden');
    $('copyNote').textContent = tr('Сылтама әзер. Астагы юлдан күчереп алырга мөмкин.', 'Ссылка готова. Её можно скопировать из поля ниже.');
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(link).then(() => {
        $('copyNote').textContent = tr('Сылтама күчереп алынды.', 'Ссылка скопирована.');
      }).catch(() => {});
    }
  });

  $('teacherSurah').addEventListener('change', () => {
    current = bySlug.get($('teacherSurah').value) || current;
    $('teacherLink').classList.add('hidden');
    $('copyNote').textContent = '';
  });
  $('teacherGroup').addEventListener('change', () => {
    $('teacherLink').classList.add('hidden');
    $('copyNote').textContent = '';
  });

  $('startReviewBtn').addEventListener('click', () => {
    reviewIndex = 0;
    renderReview();
    show('review');
  });
  $('showAnswerBtn').addEventListener('click', () => {
    $('reviewAnswer').classList.remove('hidden');
    $('showAnswerBtn').classList.add('hidden');
    $('nextReviewBtn').classList.remove('hidden');
  });
  $('nextReviewBtn').addEventListener('click', () => {
    if (reviewIndex < (current.review || current.questions).length - 1) {
      reviewIndex += 1;
      renderReview();
      window.scrollTo({top: 0, behavior: 'smooth'});
    } else {
      show('identity');
    }
  });

  $('startTestBtn').addEventListener('click', () => {
    const name = $('studentName').value.trim();
    const group = $('studentGroup').value.trim();
    if (!name || !group) {
      $('identityError').textContent = tr('Исем-фамилияне языгыз һәм группаны сайлагыз.', 'Напишите имя и фамилию и выберите группу.');
      $('identityError').classList.remove('hidden');
      return;
    }
    $('identityError').classList.add('hidden');
    quizIndex = 0;
    quizAnswers = Array(current.questions.length).fill(null);
    openText = '';
    startedAt = Date.now();
    attemptId = globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    sent = false;
    sending = false;
    renderQuiz();
    show('quiz');
  });

  $('nextQuizBtn').addEventListener('click', () => {
    if (quizIndex < current.questions.length) {
      if (answerChecked) {
        quizIndex += 1;
        renderQuiz();
        window.scrollTo({top: 0, behavior: 'smooth'});
        return;
      }
      const chosen = document.querySelector('input[name="choice"]:checked');
      if (!chosen) {
        $('quizError').textContent = tr('Тикшерү өчен бер җавапны сайлагыз.', 'Выберите один ответ.');
        $('quizError').classList.remove('hidden');
        return;
      }
      const selected = Number(chosen.value);
      const item = current.questions[quizIndex];
      const isCorrect = selected === item.a;
      quizAnswers[quizIndex] = selected;
      answerChecked = true;
      document.querySelectorAll('.option').forEach((option, index) => {
        option.classList.add('locked');
        option.querySelector('input').disabled = true;
        if (index === item.a) option.classList.add('correct');
        if (index === selected && !isCorrect) option.classList.add('wrong');
      });
      $('quizFeedback').className = `feedback ${isCorrect ? 'correct' : 'wrong'}`;
      $('feedbackTitle').textContent = isCorrect ? tr('Дөрес җавап!', 'Верно!') : tr('Бу җавап дөрес түгел.', 'Ответ неверный.');
      $('feedbackText').textContent = isCorrect
        ? item.basis
        : tr(`Дөрес җавап: ${answerWithExplanation(item)}`, `Правильный ответ: ${answerWithExplanation(item)}`);
      $('nextQuizBtn').textContent = tr('Алга', 'Далее');
      $('quizError').classList.add('hidden');
      return;
    }
    openText = $('openAnswer').value.trim();
    if (!openText) {
      $('quizError').textContent = tr('Соңгы сорауга җавап языгыз.', 'Напишите ответ на последний вопрос.');
      $('quizError').classList.remove('hidden');
      return;
    }
    finish();
  });

  async function sendResult() {
    const button = $('sendResultBtn');
    if (sent || sending) return;
    sending = true;
    button.disabled = true;
    $('sendInstruction').textContent = '';
    $('sendInstruction').classList.add('hidden');
    $('resultSendNote').textContent = '';
    const score = current.questions.reduce((sum, item, index) => sum + Number(quizAnswers[index] === item.a), 0);
    const payload = {
      attemptId,
      studentName: $('studentName').value.trim(),
      group: $('studentGroup').value.trim(),
      surahSlug: current.slug,
      surahTitle: originalTitles.get(current.slug) || current.title,
      score,
      total: current.questions.length,
      durationSeconds: Math.min(86400, Math.max(1, Math.round((Date.now() - startedAt) / 1000))),
      answers: current.questions.map((item, index) => ({
        number: index + 1,
        selected: quizAnswers[index],
        correct: item.a,
        isCorrect: quizAnswers[index] === item.a
      })),
      openQuestion: current.open,
      openAnswer: openText
    };
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(resultsEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.error || 'send_failed');
      sent = true;
      $('sendInstruction').textContent = tr('Эшегез укытучы журналына теркәлде.', 'Ваша работа записана в журнале преподавателя.');
      $('sendInstruction').classList.remove('hidden');
      $('resultSendNote').textContent = '';
      button.classList.add('hidden');
    } catch {
      button.disabled = false;
      button.textContent = tr('Кабат җибәрергә', 'Отправить ещё раз');
      button.classList.remove('hidden');
      $('sendInstruction').textContent = tr('Эшегез журналга теркәлмәде. Кабат җибәрергә кирәк.', 'Работа не записана в журнале. Отправьте ещё раз.');
      $('sendInstruction').classList.remove('hidden');
      $('resultSendNote').textContent = '';
    } finally {
      clearTimeout(timer);
      sending = false;
    }
  }
  $('sendResultBtn').addEventListener('click', sendResult);

  $('retryBtn').addEventListener('click', () => {
    if (!sent && !confirm(tr('Нәтиҗә әле укытучыга җибәрелмәде. Чыннан да кабат үтәргәме?', 'Результат ещё не записан в журнале. Начать тест заново?'))) return;
    reviewIndex = 0;
    quizIndex = 0;
    quizAnswers = [];
    openText = '';
    $('openAnswer').value = '';
    show('intro');
  });

  if (requestedSlug && bySlug.has(requestedSlug)) show('intro');
  else show('home');
})();


(() => {
  const tt = document.getElementById('languageTt');
  const ru = document.getElementById('languageRu');
  if (!tt || !ru) return;
  const urlTt = new URL(location.href);
  urlTt.searchParams.delete('lang');
  const urlRu = new URL(location.href);
  urlRu.searchParams.set('lang', 'ru');
  tt.href = urlTt.toString();
  ru.href = urlRu.toString();
  const russian = new URLSearchParams(location.search).get('lang') === 'ru';
  (russian ? ru : tt).setAttribute('aria-current', 'page');
  if (!russian) return;
  document.documentElement.lang = 'ru';
  const set = (selector, value) => {
    const el = document.querySelector(selector);
    if (el) el.textContent = value;
  };
  const label = (selector, value) => {
    const el = document.querySelector(selector);
    if (el && el.firstChild?.nodeType === Node.TEXT_NODE) el.firstChild.textContent = value;
  };
  set('.brand strong', 'Уроки тафсира');
  set('.brand small', '29-й и 30-й джузы и «Аль-Фатиха»');
  set('#home .eyebrow', 'Закрепляем знания по тафсиру');
  set('#home h1', 'Уроки по сурам');
  set('#home .lead', 'Прочитайте пояснение к суре, повторите его по вопросам, затем пройдите тест и напишите свой ответ.');
  set('#home .teacher .eyebrow', 'Для преподавателя');
  set('#home .teacher h2', 'Ссылка на урок');
  set('#home .teacher > p:nth-of-type(2)', 'Выберите суру и группу, затем отправьте ученику готовую ссылку.');
  label('#home .teacher label.field:nth-of-type(1)', 'Сура');
  label('#home .teacher label.field:nth-of-type(2)', 'Группа');
  set('#copyLinkBtn', 'Скопировать ссылку');
  set('#home .teacher > p:last-child a', 'Журнал результатов →');
  set('#intro .eyebrow', 'Знакомство с уроком');
  document.getElementById('tafsirText')?.setAttribute('aria-label', 'Смысл и пояснение суры');
  set('#review .eyebrow span:first-child', 'Повторение по вопросам');
  set('#review .think', 'Сначала подумайте над ответом сами. Затем сравните его с пояснением.');
  set('#reviewAnswer strong', 'Ответ');
  set('#showAnswerBtn', 'Показать ответ');
  set('#identity .eyebrow', 'Данные ученика');
  set('#identity h1', 'Кто проходит тест?');
  set('#identity .lead', 'Напишите имя и фамилию и выберите группу, чтобы результат был записан правильно.');
  label('#identity .identity-grid label.field:first-child', 'Имя и фамилия');
  label('#identity .identity-grid label.field:nth-child(2)', 'Группа');
  document.getElementById('studentName')?.setAttribute('placeholder', 'Имя и фамилия');
  set('#identity .hint', 'Тест начнётся после ввода имени и выбора группы.');
  set('#startTestBtn', 'Начать тест');
  set('#quiz .open-note', 'Напишите ответ своими словами.');
  set('#nextQuizBtn', 'Проверить');
  set('#result .eyebrow', 'Урок завершён');
  set('#result h1', 'Машааллах, вы завершили урок!');
  set('#result .score-card:nth-child(1) span', 'Правильных ответов');
  set('#result .score-card:nth-child(2) span', 'Ошибок');
  set('#result .score-card:nth-child(3) span', 'Открытый ответ дан');
  set('#result .done-card strong', 'Открытый ответ');
  const step = document.querySelector('#result .action-step:not(#sendInstruction)');
  if (step) {
    const strong = document.createElement('strong');
    strong.textContent = 'Практический шаг:';
    step.replaceChildren(strong, document.createTextNode(' Выберите одно доброе дело, о котором напоминает эта сура, и постарайтесь совершить его.'));
  }
  set('#result .hint', 'Работа по этой суре завершена. Автоматического перехода к другой суре нет.');
  set('#sendResultBtn', 'Отправить ещё раз');
  set('#retryBtn', 'Пройти ещё раз');
  document.getElementById('teacherLink')?.setAttribute('aria-label', 'Готовая ссылка');
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = `${document.title}: смысл аятов, вопросы для повторения и тест на русском языке.`;
  const socialTitle = document.querySelector('meta[property="og:title"]');
  if (socialTitle) socialTitle.content = document.title;
  const socialDescription = document.querySelector('meta[property="og:description"]');
  if (socialDescription && description) socialDescription.content = description.content;
})();
