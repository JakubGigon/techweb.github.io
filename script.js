const data = {
  pl: {
    'nav.home': 'Główna',
    'nav.courses': 'Kursy',
    'nav.quizzes': 'Quizy',
    'nav.account': 'Konto',
    'nav.html': 'HTML',
    'nav.css': 'CSS',
    'theme.dark': 'Ciemny',
    'theme.light': 'Jasny',
    'home.eyebrow': 'Nauka technologii webowych',
    'home.title': 'Ucz się HTML i CSS krok po kroku',
    'home.metaTitle': 'JGschools | Strona główna',
    'home.desc': 'JGschools to platforma edukacyjna wzorowana na W3Schools: krótkie lekcje, przykłady kodu, quizy i materiały uporządkowane według poziomu trudności.',
    'home.start': 'Rozpocznij naukę',
    'home.quiz': 'Sprawdź się',
    'search.title': 'Wyszukaj materiał',
    'search.placeholder': 'Wpisz: HTML, CSS, formularze, selektory...',
    'search.matching': 'Materiał pasujący do wyszukiwania:',
    'search.open': 'Otwórz',
    'search.noResults': 'Brak wyników. Spróbuj innego hasła.',
    'home.featured': 'Polecane kursy',
    'home.featured.html.badge': 'HTML',
    'home.featured.html.title': 'Podstawy HTML5',
    'home.featured.html.desc': 'Naucz się struktury strony, nagłówków, list, linków i semantycznych znaczników.',
    'home.featured.html.link': 'Przejdź do lekcji',
    'home.featured.css.badge': 'CSS',
    'home.featured.css.title': 'Stylowanie CSS3',
    'home.featured.css.desc': 'Poznaj selektory, kolory, układ Flexbox, responsywność i dobre praktyki UX.',
    'home.featured.css.link': 'Przejdź do lekcji',
    'home.featured.quiz.badge': 'Quiz',
    'home.featured.quiz.title': 'Quiz HTML i CSS',
    'home.featured.quiz.desc': 'Sprawdź wiedzę w krótkich testach z automatycznym wynikiem.',
    'home.featured.quiz.link': 'Rozwiąż quiz',
    'courses.title': 'Kursy',
    'courses.metaTitle': 'JGschools | Kursy',
    'courses.lead': 'Materiały są uporządkowane według poziomu trudności, aby ułatwić samodzielną naukę.',
    'courses.html.title': 'HTML5 od podstaw',
    'courses.html.description': 'Struktura dokumentu, znaczniki semantyczne, listy, linki, obrazy i formularze.',
    'courses.html.level': 'Poziom: początkujący',
    'courses.html.format': 'Forma: lekcje tekstowe + przykłady kodu',
    'courses.html.link': 'Otwórz kurs HTML',
    'courses.css.title': 'CSS3 praktycznie',
    'courses.css.description': 'Kolory, typografia, selektory, box model, Flexbox, media queries i responsywność.',
    'courses.css.level': 'Poziom: początkujący/średni',
    'courses.css.format': 'Forma: przykłady + ćwiczenia',
    'courses.css.link': 'Otwórz kurs CSS',
    'courses.how.title': 'Jak korzystać z platformy?',
    'courses.how.step1': 'Wybierz kurs z listy.',
    'courses.how.step2': 'Przeczytaj krótką lekcję i przeanalizuj przykład kodu.',
    'courses.how.step3': 'Przejdź do quizu, aby utrwalić wiedzę.',
    'html.title': 'Kurs HTML5',
    'html.lead': 'HTML opisuje strukturę strony. Dzięki semantycznym znacznikom przeglądarka, wyszukiwarki i czytniki ekranu lepiej rozumieją treść.',
    'html.structure': 'Podstawowa struktura',
    'html.tags': 'Najważniejsze znaczniki',
    'html.tag.h1': '<h1>-<h6> — nagłówki.',
    'html.tag.p': '<p> — akapit tekstu.',
    'html.tag.a': '<a> — link do innej strony.',
    'html.tag.img': '<img> — grafika z tekstem alternatywnym.',
    'html.tag.form': '<form> — formularz dla użytkownika.',
    'html.quiz': 'Przejdź do quizu HTML',
    'html.tip.title': 'Wskazówka',
    'html.tip.text': 'Na każdej podstronie używaj tylko jednego głównego nagłówka H1 i zachowuj logiczną hierarchię sekcji.',
    'css.title': 'Kurs CSS3',
    'css.lead': 'CSS odpowiada za wygląd strony: kolory, odstępy, układ elementów, animacje i responsywność.',
    'css.example': 'Przykład stylowania',
    'css.responsive': 'Responsywność',
    'css.responsiveText': 'Responsywne strony korzystają z elastycznych siatek, jednostek względnych oraz zapytań media queries.',
    'css.quiz': 'Przejdź do quizu CSS',
    'css.tip.title': 'Wskazówka',

    'css.tip.text': 'Zadbaj o kontrast, czytelne odstępy i możliwość korzystania z witryny na smartfonie.',
    'quizy.title': 'Quizy',
    'quizy.metaTitle': 'JGschools | Quizy',
    'quizy.lead': 'Wybierz quiz i sprawdź swoją wiedzę. Wynik pojawi się od razu po zakończeniu testu.',
    'quizy.html.title': 'Quiz HTML',
    'quizy.html.desc': 'Pytania o strukturę dokumentu, znaczniki i semantykę.',
    'quizy.css.title': 'Quiz CSS',
    'quizy.css.desc': 'Pytania o selektory, stylowanie i responsywność.',
    'quizy.start': 'Rozpocznij',
    'qhtml.title': 'Quiz HTML',
    'qhtml.metaTitle': 'JGschools | Quiz HTML',
    'qhtml.q1': '1. Który znacznik oznacza główną treść strony?',
    'qhtml.q1a': '<main>',
    'qhtml.q1b': '<style>',
    'qhtml.q1c': '<script>',
    'qhtml.q2': '2. Do czego służy atrybut alt w obrazku?',
    'qhtml.q2a': 'Do ustawienia koloru',
    'qhtml.q2b': 'Do tekstu alternatywnego',
    'qhtml.q2c': 'Do uruchomienia skryptu',
    'qhtml.q3': '3. Który znacznik tworzy link?',
    'qhtml.q3a': '<linkto>',
    'qhtml.q3b': '<a>',
    'qhtml.q3c': '<href>',
    'qhtml.submit': 'Sprawdź wynik',
    'qcss.title': 'Quiz CSS',
    'qcss.metaTitle': 'JGschools | Quiz CSS',
    'qcss.q1': '1. Które polecenie zmienia kolor tekstu?',
    'qcss.q1a': 'text-color',
    'qcss.q1b': 'color',
    'qcss.q1c': 'font-paint',
    'qcss.q2': '2. Co umożliwia @media?',
    'qcss.q2a': 'Responsywne style dla ekranów',
    'qcss.q2b': 'Tworzenie linków HTML',
    'qcss.q2c': 'Wysyłanie formularza',
    'qcss.q3': '3. Która właściwość ustawia elementy w elastycznym układzie?',
    'qcss.q3a': 'display: flex',
    'qcss.q3b': 'display: table-only',
    'qcss.q3c': 'layout: mobile',
    'qcss.submit': 'Sprawdź wynik',
    'account.title': 'Panel użytkownika',
    'account.metaTitle': 'JGschools | Konto',
    'account.lead': 'Zaloguj się lub zarejestruj.',
    'account.login.title': 'Logowanie',
    'account.login.email': 'E-mail',
    'account.login.password': 'Hasło',
    'account.login.submit': 'Zaloguj',
    'account.register.title': 'Rejestracja',
    'account.register.name': 'Imię',
    'account.register.email': 'E-mail',
    'account.register.password': 'Hasło',
    'account.register.rules': 'Akceptuję regulamin platformy',
    'account.register.submit': 'Zarejestruj',
    'form.success': 'Formularz został poprawnie wypełniony.',
    'form.error': 'Uzupełnij poprawnie wszystkie wymagane pola.',
    'quiz.result': 'Twój wynik: {score}/3'
  },
  en: {
    'nav.home': 'Home',
    'nav.courses': 'Courses',
    'nav.quizzes': 'Quizzes',
    'nav.account': 'Account',
    'nav.html': 'HTML',
    'nav.css': 'CSS',
    'theme.dark': 'Dark',
    'theme.light': 'Light',
    'home.eyebrow': 'Web technologies learning',
    'home.title': 'Learn HTML and CSS step by step',
    'home.metaTitle': 'JGschools | Home',
    'home.desc': 'JGschools is an educational platform inspired by W3Schools: short lessons, code examples, quizzes and materials grouped by difficulty level.',
    'home.start': 'Start learning',
    'home.quiz': 'Test yourself',
    'search.title': 'Search materials',
    'search.placeholder': 'Type: HTML, CSS, forms, selectors...',
    'search.matching': 'Matching material for search:',
    'search.open': 'Open',
    'search.noResults': 'No results found. Try another keyword.',
    'home.featured': 'Featured courses',
    'home.featured.html.badge': 'HTML',
    'home.featured.html.title': 'HTML Basics',
    'home.featured.html.desc': 'Learn page structure, headings, lists, links, and semantic tags.',
    'home.featured.html.link': 'Go to lesson',
    'home.featured.css.badge': 'CSS',
    'home.featured.css.title': 'CSS3 Styling',
    'home.featured.css.desc': 'Learn selectors, colors, Flexbox layout, responsiveness, and good UX practices.',
    'home.featured.css.link': 'Go to lesson',
    'home.featured.quiz.badge': 'Quiz',
    'home.featured.quiz.title': 'HTML and CSS Quiz',
    'home.featured.quiz.desc': 'Test your knowledge in short quizzes with instant scoring.',
    'home.featured.quiz.link': 'Start the quiz',
    'courses.title': 'Courses',
    'courses.metaTitle': 'JGschools | Courses',
    'courses.lead': 'Materials are arranged by difficulty level to make self-study easier.',
    'courses.html.title': 'HTML5 basics',
    'courses.html.description': 'Document structure, semantic tags, lists, links, images and forms.',
    'courses.html.level': 'Level: beginner',
    'courses.html.format': 'Format: text lessons + code examples',
    'courses.html.link': 'Open HTML course',
    'courses.css.title': 'CSS3 in practice',
    'courses.css.description': 'Colors, typography, selectors, box model, Flexbox, media queries and responsiveness.',
    'courses.css.level': 'Level: beginner/intermediate',
    'courses.css.format': 'Format: examples + exercises',
    'courses.css.link': 'Open CSS course',
    'courses.how.title': 'How to use the platform?',
    'courses.how.step1': 'Choose a course from the list.',
    'courses.how.step2': 'Read the short lesson and study the code example.',
    'courses.how.step3': 'Go to the quiz to reinforce knowledge.',
    'html.title': 'HTML5 course',
    'html.lead': 'HTML describes the structure of a page. Semantic tags help browsers, search engines, and screen readers understand the content better.',
    'html.structure': 'Basic structure',
    'html.tags': 'Key tags',
    'html.tag.h1': '<h1>-<h6> — headings.',
    'html.tag.p': '<p> — paragraph text.',
    'html.tag.a': '<a> — link to another page.',
    'html.tag.img': '<img> — image with alternative text.',
    'html.tag.form': '<form> — user input form.',
    'html.quiz': 'Go to HTML quiz',
    'html.tip.title': 'Tip',
    'html.tip.text': 'On every page use only one main H1 heading and keep a logical section hierarchy.',
    'css.title': 'CSS3 course',
    'css.lead': 'CSS defines the appearance of a page: colors, spacing, layout, animations and responsiveness.',
    'css.example': 'Styling example',
    'css.responsive': 'Responsiveness',
    'css.quiz': 'Go to CSS quiz',
    'css.tip.title': 'Tip',
    'css.tip.text': 'Make sure there is enough contrast, clear spacing and the site works well on mobile.',
    'quizy.title': 'Quizzes',
    'quizy.metaTitle': 'JGschools | Quizzes',
    'quizy.lead': 'Choose a quiz and check your knowledge. The result will appear immediately after completing the test.',
    'quizy.html.title': 'HTML Quiz',
    'quizy.html.desc': 'Questions about document structure, tags and semantics.',
    'quizy.css.title': 'CSS Quiz',
    'quizy.css.desc': 'Questions about selectors, styling and responsiveness.',
    'quizy.start': 'Start',
    'qhtml.title': 'HTML Quiz',
    'qhtml.metaTitle': 'JGschools | HTML Quiz',
    'qhtml.q1': '1. Which tag marks the main content of the page?',
    'qhtml.q1a': '<main>',
    'qhtml.q1b': '<style>',
    'qhtml.q1c': '<script>',
    'qhtml.q2': '2. What is the alt attribute in an image used for?',
    'qhtml.q2a': 'To set the color',
    'qhtml.q2b': 'For alternative text',
    'qhtml.q2c': 'To run a script',
    'qhtml.q3': '3. Which tag creates a link?',
    'qhtml.q3a': '<linkto>',
    'qhtml.q3b': '<a>',
    'qhtml.q3c': '<href>',
    'qhtml.submit': 'Check result',
    'qcss.title': 'CSS Quiz',
    'qcss.metaTitle': 'JGschools | CSS Quiz',
    'qcss.q1': '1. Which command changes the text color?',
    'qcss.q1a': 'text-color',
    'qcss.q1b': 'color',
    'qcss.q1c': 'font-paint',
    'qcss.q2': '2. What does @media enable?',
    'qcss.q2a': 'Responsive styles for screens',
    'qcss.q2b': 'Creating HTML links',
    'qcss.q2c': 'Sending a form',
    'qcss.q3': '3. Which property places elements in a flexible layout?',
    'qcss.q3a': 'display: flex',
    'qcss.q3b': 'display: table-only',
    'qcss.q3c': 'layout: mobile',
    'qcss.submit': 'Check result',
    'account.title': 'User panel',
    'account.metaTitle': 'JGschools | Account',
    'account.lead': 'Please log in or register your account.',
    'account.login.title': 'Login',
    'account.login.email': 'E-mail',
    'account.login.password': 'Password',
    'account.login.submit': 'Sign in',
    'account.register.title': 'Registration',
    'account.register.name': 'Name',
    'account.register.email': 'E-mail',
    'account.register.password': 'Password',
    'account.register.rules': 'I accept the platform rules',
    'account.register.submit': 'Register',
    'form.success': 'The form has been filled out successfully.',
    'form.error': 'Fill in all required fields correctly.',
    'quiz.result': 'Your score: {score}/3'
  }
};

const lessons = [
  {
    titleKey: 'courses.html.title',
    url: 'Html.html',
    tags: {
      pl: 'html znaczniki struktura header main footer formularze linki obrazy',
      en: 'html tags structure header main footer forms links images'
    }
  },
  {
    titleKey: 'courses.css.title',
    url: 'Css.html',
    tags: {
      pl: 'css selektory kolory flexbox responsywność media queries style',
      en: 'css selectors colors flexbox responsiveness media queries styles'
    }
  },
  {
    titleKey: 'qhtml.title',
    url: 'Qhtml.html',
    tags: {
      pl: 'quiz html test znaczniki semantyka',
      en: 'quiz html test tags semantics'
    }
  },
  {
    titleKey: 'qcss.title',
    url: 'Qcss.html',
    tags: {
      pl: 'quiz css test selektory responsywność',
      en: 'quiz css test selectors responsiveness'
    }
  }
];

function applyTheme() {
  const saved = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);

  const btn = document.getElementById('themeBtn');

  if (btn) {
    const lang = localStorage.getItem('lang') || 'pl';
    const label = saved === 'dark' ? data[lang]['theme.light'] : data[lang]['theme.dark'];
    btn.textContent = label;
  }
}

function translate(key, replacements = {}) {
  const lang = localStorage.getItem('lang') || 'pl';
  let text = data[lang][key] || '';

  Object.entries(replacements).forEach(([replacementKey, value]) => {
    text = text.replace(`{${replacementKey}}`, value);
  });

  return text;
}

function applyLang() {
  const lang = localStorage.getItem('lang') || 'pl';

  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;

    if (data[lang][key]) {
      el.textContent = data[lang][key];
    }
  });

  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    const key = el.dataset.i18nTitle;

    if (data[lang][key]) {
      el.textContent = data[lang][key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;

    if (data[lang][key]) {
      el.placeholder = data[lang][key];
    }
  });

  const lb = document.getElementById('langBtn');

  if (lb) {
    lb.textContent = lang === 'pl' ? 'EN' : 'PL';
  }

  applyTheme();
}

document.addEventListener('DOMContentLoaded', () => {
  applyLang();
  applyTheme();

  document.getElementById('themeBtn')?.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', next);
    applyTheme();
  });

  document.getElementById('langBtn')?.addEventListener('click', () => {
    const currentLang = localStorage.getItem('lang') || 'pl';
    const nextLang = currentLang === 'pl' ? 'en' : 'pl';
    localStorage.setItem('lang', nextLang);
    applyLang();
  });

  const search = document.getElementById('courseSearch');
  const results = document.getElementById('searchResults');

  search?.addEventListener('input', () => {
    const q = search.value.toLowerCase().trim();
    const lang = localStorage.getItem('lang') || 'pl';

    results.innerHTML = '';

    if (q.length < 2) {
      return;
    }

    lessons
      .filter((l) => (translate(l.titleKey) + ' ' + l.tags[lang]).toLowerCase().includes(q))
      .forEach((l) => {
        const div = document.createElement('article');
        div.className = 'search-result';
        div.innerHTML = `
          <h3>${translate(l.titleKey)}</h3>
          <p>${translate('search.matching')} <strong>${q}</strong></p>
          <a href="${l.url}">${translate('search.open')}</a>
        `;
        results.appendChild(div);
      });

    if (!results.innerHTML) {
      results.innerHTML = `<p>${translate('search.noResults')}</p>`;
    }
  });

  const answers = {
    html: {
      q1: 'a',
      q2: 'b',
      q3: 'b'
    },
    css: {
      q1: 'b',
      q2: 'a',
      q3: 'a'
    }
  };

  document.querySelectorAll('.quiz-form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const type = form.dataset.quiz;
      let score = 0;

      Object.keys(answers[type]).forEach((q) => {
        if (new FormData(form).get(q) === answers[type][q]) {
          score++;
        }
      });

      const result = form.querySelector('.quiz-result');
      result.textContent = translate('quiz.result', { score });
      result.className = 'quiz-result ' + (score >= 2 ? 'ok' : 'bad');
    });
  });

  ['loginForm', 'registerForm'].forEach((id) => {
    const form = document.getElementById(id);

    form?.addEventListener('submit', (e) => {
      e.preventDefault();

      const msg = form.querySelector('.form-message');
      const lang = localStorage.getItem('lang') || 'pl';

      if (form.checkValidity()) {
        msg.textContent = data[lang]['form.success'];
        msg.className = 'form-message ok';
        form.reset();
      } else {
        msg.textContent = data[lang]['form.error'];
        msg.className = 'form-message bad';
        form.reportValidity();
      }
    });
  });
});

