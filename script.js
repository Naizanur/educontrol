// ========== i18n ==========
const translations = {
  ru: {
    logo: "EduControl",
    nav_home: "Главная",
    nav_tests: "Тесты",
    nav_plans: "Планы уроков",
    nav_about: "О проекте",
    hero_title: "Тесты по информатике для школьников",
    hero_subtitle: "10 тестов по разным темам: устройство компьютера, Python, Scratch, HTML, CSS и другие. Также готовые планы уроков (ҚМЖ). На русском и казахском языках.",
    btn_tests: "Пройти тест",
    btn_plans: "Планы уроков",
    feat1_title: "Тесты по информатике",
    feat1_desc: "10 тестов на разные темы: компьютер, Python, Scratch, HTML, CSS и другое.",
    feat2_title: "ҚМЖ / Планы",
    feat2_desc: "Готовые краткосрочные планы уроков. Скачивайте и загружайте свои.",
    feat3_title: "Два языка",
    feat3_desc: "Полная поддержка русского и казахского языков. Переключайте в один клик.",
    tests_title: "Тесты по информатике",
    tests_desc: "Выберите тему и пройдите тест. После ответа вы сразу увидите результат и правильные ответы.",
    filter_all: "Все",
    filter_hardware: "Устройства ПК",
    filter_python: "Python",
    filter_scratch: "Scratch",
    filter_html: "HTML",
    filter_css: "CSS",
    filter_algo: "Алгоритмы",
    filter_internet: "Интернет",
    filter_os: "ОС и файлы",
    filter_inf: "Информатика",
    filter_math: "Математика",
    filter_kazakh: "Қазақ тілі",
    filter_history: "История",
    filter_physics: "Физика",
    btn_check: "Проверить",
    btn_restart: "Заново",
    plans_title: "Планы уроков (ҚМЖ)",
    plans_desc: "Готовые краткосрочные планы уроков. Скачивайте примеры или загружайте свои файлы.",
    class_all: "Все классы",
    subj_all: "Все предметы",
    btn_upload: "Загрузить план",
    upload_title: "Загрузить план урока",
    label_title: "Название",
    label_class: "Класс",
    label_subject: "Предмет",
    label_file: "Файл (PDF, DOC, DOCX)",
    btn_save: "Сохранить",
    upload_note: "Файлы сохраняются только в вашем браузере (localStorage). Это демонстрация без сервера.",
    about_title: "О проекте",
    about_text: "EduControl — простой инструмент для учителей и учеников Казахстана. Здесь можно проходить тесты по информатике (устройство компьютера, Python, Scratch, HTML, CSS и др.) и работать с готовыми краткосрочными планами уроков (ҚМЖ). Сайт полностью на двух языках и работает без регистрации.",
    about_text2: "Это учебный проект на HTML, CSS и JavaScript. Все данные тестов и загруженные планы хранятся локально в браузере.",
    footer_text: "© 2026 EduControl. Образовательная платформа для Казахстана.",
    questions: "вопросов",
    start: "Начать",
    download: "Скачать",
    delete: "Удалить",
    no_plans: "Планов пока нет. Загрузите первый!",
    result_text: "Ваш результат:",
    of: "из",
    correct: "правильных ответов",
    sample: "Пример",
    uploaded: "Загружено вами"
  },
  kk: {
    logo: "EduControl",
    nav_home: "Басты бет",
    nav_tests: "Тесттер",
    nav_plans: "Сабақ жоспарлары",
    nav_about: "Жоба туралы",
    hero_title: "Оқушыларға арналған информатика тесттері",
    hero_subtitle: "10 тест әртүрлі тақырыптар бойынша: компьютер құрылғылары, Python, Scratch, HTML, CSS және басқалар. Сондай-ақ дайын ҚМЖ. Қазақ және орыс тілдерінде.",
    btn_tests: "Тест тапсыру",
    btn_plans: "Сабақ жоспарлары",
    feat1_title: "Информатика тесттері",
    feat1_desc: "10 тест: компьютер, Python, Scratch, HTML, CSS және басқа тақырыптар.",
    feat2_title: "ҚМЖ / Жоспарлар",
    feat2_desc: "Дайын қысқа мерзімді сабақ жоспарлары. Жүктеп алыңыз немесе өз жоспарыңызды қосыңыз.",
    feat3_title: "Екі тіл",
    feat3_desc: "Қазақ және орыс тілдерін толық қолдау. Бір батырмамен ауыстырыңыз.",
    tests_title: "Информатика тесттері",
    tests_desc: "Тақырыпты таңдап, тестті өтіңіз. Жауаптан кейін нәтижені және дұрыс жауаптарды бірден көресіз.",
    filter_all: "Барлығы",
    filter_hardware: "Компьютер құрылғылары",
    filter_python: "Python",
    filter_scratch: "Scratch",
    filter_html: "HTML",
    filter_css: "CSS",
    filter_algo: "Алгоритмдер",
    filter_internet: "Интернет",
    filter_os: "ОЖ және файлдар",
    filter_inf: "Информатика",
    filter_math: "Математика",
    filter_kazakh: "Қазақ тілі",
    filter_history: "Тарих",
    filter_physics: "Физика",
    btn_check: "Тексеру",
    btn_restart: "Қайтадан",
    plans_title: "Сабақ жоспарлары (ҚМЖ)",
    plans_desc: "Дайын қысқа мерзімді сабақ жоспарлары. Мысалдарды жүктеп алыңыз немесе өз файлдарыңызды қосыңыз.",
    class_all: "Барлық сыныптар",
    subj_all: "Барлық пәндер",
    btn_upload: "Жоспар жүктеу",
    upload_title: "Сабақ жоспарын жүктеу",
    label_title: "Атауы",
    label_class: "Сынып",
    label_subject: "Пән",
    label_file: "Файл (PDF, DOC, DOCX)",
    btn_save: "Сақтау",
    upload_note: "Файлдар тек сіздің браузеріңізде сақталады (localStorage). Бұл серверсіз демонстрация.",
    about_title: "Жоба туралы",
    about_text: "EduControl — Қазақстан мұғалімдері мен оқушыларына арналған қарапайым құрал. Мұнда информатика бойынша тесттер (компьютер құрылғылары, Python, Scratch, HTML, CSS және т.б.) және дайын ҚМЖ бар. Сайт толығымен екі тілде және тіркеусіз жұмыс істейді.",
    about_text2: "Бұл HTML, CSS және JavaScript негізіндегі оқу жобасы. Тест деректері мен жүктелген жоспарлар браузерде жергілікті сақталады.",
    footer_text: "© 2026 EduControl. Қазақстанға арналған білім платформасы.",
    questions: "сұрақ",
    start: "Бастау",
    download: "Жүктеу",
    delete: "Жою",
    no_plans: "Әзірге жоспар жоқ. Біріншісін жүктеңіз!",
    result_text: "Сіздің нәтижеңіз:",
    of: "/",
    correct: "дұрыс жауап",
    sample: "Мысал",
    uploaded: "Сіз жүктеген"
  }
};

let currentLang = localStorage.getItem("eduLang") || "ru";

function t(key) {
  return translations[currentLang][key] || key;
}

function applyTranslations() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (translations[currentLang][key]) {
      el.textContent = translations[currentLang][key];
    }
  });
  document.documentElement.lang = currentLang === "kk" ? "kk" : "ru";
  renderTests();
  renderPlans();
}

// ========== 10 Informatics Tests ==========
const testsData = [
  // 1. Устройства компьютера
  {
    id: "hw1",
    topic: "hardware",
    title: { ru: "Устройство компьютера — Основы", kk: "Компьютер құрылғылары — Негіздер" },
    questions: 5,
    items: [
      {
        q: { ru: "Какое устройство является «мозгом» компьютера?", kk: "Компьютердің «миы» қай құрылғы?" },
        options: [
          { ru: "Жёсткий диск", kk: "Қатты диск" },
          { ru: "Процессор (CPU)", kk: "Процессор (CPU)" },
          { ru: "Монитор", kk: "Монитор" },
          { ru: "Клавиатура", kk: "Пернетақта" }
        ],
        correct: 1
      },
      {
        q: { ru: "Оперативная память (ОЗУ / RAM) нужна для:", kk: "Оперативті жад (ОЗУ / RAM) не үшін керек?" },
        options: [
          { ru: "Долговременного хранения файлов", kk: "Файлдарды ұзақ сақтау үшін" },
          { ru: "Временного хранения данных во время работы программ", kk: "Бағдарламалар жұмыс істегенде деректерді уақытша сақтау үшін" },
          { ru: "Вывода изображения на экран", kk: "Экранға сурет шығару үшін" },
          { ru: "Подключения к интернету", kk: "Интернетке қосылу үшін" }
        ],
        correct: 1
      },
      {
        q: { ru: "Какое устройство является устройством ввода?", kk: "Қай құрылғы енгізу құрылғысы?" },
        options: [
          { ru: "Принтер", kk: "Принтер" },
          { ru: "Монитор", kk: "Монитор" },
          { ru: "Мышь", kk: "Тінтуір" },
          { ru: "Колонки", kk: "Динамиктер" }
        ],
        correct: 2
      },
      {
        q: { ru: "SSD и HDD — это:", kk: "SSD және HDD — бұл:" },
        options: [
          { ru: "Типы процессоров", kk: "Процессор түрлері" },
          { ru: "Накопители (устройства хранения данных)", kk: "Сақтау құрылғылары" },
          { ru: "Виды оперативной памяти", kk: "Оперативті жад түрлері" },
          { ru: "Модели мониторов", kk: "Монитор модельдері" }
        ],
        correct: 1
      },
      {
        q: { ru: "Материнская плата нужна для:", kk: "Аналық плата не үшін керек?" },
        options: [
          { ru: "Только для красоты", kk: "Тек әдемілік үшін" },
          { ru: "Соединения всех компонентов компьютера", kk: "Компьютердің барлық бөліктерін біріктіру үшін" },
          { ru: "Хранения файлов", kk: "Файлдарды сақтау үшін" },
          { ru: "Печати документов", kk: "Құжаттарды басып шығару үшін" }
        ],
        correct: 1
      }
    ]
  },
  // 2. Программное обеспечение
  {
    id: "hw2",
    topic: "hardware",
    title: { ru: "Программное обеспечение", kk: "Бағдарламалық қамтамасыз ету" },
    questions: 5,
    items: [
      {
        q: { ru: "Что такое операционная система?", kk: "Операциялық жүйе дегеніміз не?" },
        options: [
          { ru: "Программа для рисования", kk: "Сурет салу бағдарламасы" },
          { ru: "Основная программа, управляющая компьютером", kk: "Компьютерді басқаратын негізгі бағдарлама" },
          { ru: "Игра", kk: "Ойын" },
          { ru: "Антивирус", kk: "Антивирус" }
        ],
        correct: 1
      },
      {
        q: { ru: "Какая из программ является операционной системой?", kk: "Қайсысы операциялық жүйе?" },
        options: [
          { ru: "Microsoft Word", kk: "Microsoft Word" },
          { ru: "Google Chrome", kk: "Google Chrome" },
          { ru: "Windows / Linux / macOS", kk: "Windows / Linux / macOS" },
          { ru: "Photoshop", kk: "Photoshop" }
        ],
        correct: 2
      },
      {
        q: { ru: "Прикладное ПО — это:", kk: "Қолданбалы БҚ — бұл:" },
        options: [
          { ru: "Программы, которые помогают решать конкретные задачи пользователя", kk: "Пайдаланушының нақты тапсырмаларын шешуге көмектесетін бағдарламалар" },
          { ru: "Только операционные системы", kk: "Тек операциялық жүйелер" },
          { ru: "Драйверы устройств", kk: "Құрылғы драйверлері" },
          { ru: "BIOS", kk: "BIOS" }
        ],
        correct: 0
      },
      {
        q: { ru: "Драйвер нужен для:", kk: "Драйвер не үшін керек?" },
        options: [
          { ru: "Игры", kk: "Ойын үшін" },
          { ru: "Чтобы операционная система могла работать с устройством", kk: "Операциялық жүйе құрылғымен жұмыс істей алуы үшін" },
          { ru: "Создания документов", kk: "Құжаттар жасау үшін" },
          { ru: "Просмотра видео", kk: "Бейне көру үшін" }
        ],
        correct: 1
      },
      {
        q: { ru: "Антивирус относится к:", kk: "Антивирус қай топқа жатады?" },
        options: [
          { ru: "Системному ПО", kk: "Жүйелік БҚ" },
          { ru: "Прикладному ПО", kk: "Қолданбалы БҚ" },
          { ru: "Играм", kk: "Ойындар" },
          { ru: "Офисным программам", kk: "Кеңселік бағдарламалар" }
        ],
        correct: 0
      }
    ]
  },
  // 3. Python основы
  {
    id: "py1",
    topic: "python",
    title: { ru: "Python — Основы", kk: "Python — Негіздер" },
    questions: 5,
    items: [
      {
        q: { ru: "Как вывести текст на экран в Python?", kk: "Python-да мәтінді экранға қалай шығаруға болады?" },
        options: [
          { ru: "echo(\"Привет\")", kk: "echo(\"Сәлем\")" },
          { ru: "print(\"Привет\")", kk: "print(\"Сәлем\")" },
          { ru: "console.log(\"Привет\")", kk: "console.log(\"Сәлем\")" },
          { ru: "write(\"Привет\")", kk: "write(\"Сәлем\")" }
        ],
        correct: 1
      },
      {
        q: { ru: "Какой тип данных используется для целых чисел?", kk: "Бүтін сандар үшін қандай деректер түрі қолданылады?" },
        options: [
          { ru: "str", kk: "str" },
          { ru: "float", kk: "float" },
          { ru: "int", kk: "int" },
          { ru: "bool" , kk: "bool" }
        ],
        correct: 2
      },
      {
        q: { ru: "Как правильно создать переменную с числом 10?", kk: "10 саны бар айнымалыны қалай дұрыс жасауға болады?" },
        options: [
          { ru: "int x = 10", kk: "int x = 10" },
          { ru: "x := 10", kk: "x := 10" },
          { ru: "x = 10", kk: "x = 10" },
          { ru: "var x = 10", kk: "var x = 10" }
        ],
        correct: 2
      },
      {
        q: { ru: "Что делает оператор // в Python?", kk: "Python-да // операторы не істейді?" },
        options: [
          { ru: "Обычное деление", kk: "Қарапайым бөлу" },
          { ru: "Целочисленное деление", kk: "Бүтін бөлу" },
          { ru: "Возведение в степень", kk: "Дәрежеге шығару" },
          { ru: "Остаток от деления", kk: "Бөлуден қалған қалдық" }
        ],
        correct: 1
      },
      {
        q: { ru: "Как получить комментарий в Python?", kk: "Python-да пікірді қалай жазуға болады?" },
        options: [
          { ru: "// это комментарий", kk: "// бұл пікір" },
          { ru: "/* комментарий */", kk: "/* пікір */" },
          { ru: "# это комментарий", kk: "# бұл пікір" },
          { ru: "-- комментарий", kk: "-- пікір" }
        ],
        correct: 2
      }
    ]
  },
  // 4. Python продолжение
  {
    id: "py2",
    topic: "python",
    title: { ru: "Python — Условия и циклы", kk: "Python — Шарттар мен циклдер" },
    questions: 5,
    items: [
      {
        q: { ru: "Какой оператор используется для условия «если»?", kk: "«Егер» шарты үшін қай оператор қолданылады?" },
        options: [
          { ru: "when", kk: "when" },
          { ru: "if", kk: "if" },
          { ru: "for", kk: "for" },
          { ru: "while", kk: "while" }
        ],
        correct: 1
      },
      {
        q: { ru: "Цикл for в Python чаще всего используется для:", kk: "Python-дағы for циклі көбінесе не үшін қолданылады?" },
        options: [
          { ru: "Только для бесконечных циклов", kk: "Тек шексіз циклдер үшін" },
          { ru: "Перебора элементов последовательности", kk: "Тізбек элементтерін аралау үшін" },
          { ru: "Только для чисел", kk: "Тек сандар үшін" },
          { ru: "Создания функций", kk: "Функциялар жасау үшін" }
        ],
        correct: 1
      },
      {
        q: { ru: "Что выведет код: print(5 > 3)?", kk: "Код не шығарады: print(5 > 3)?" },
        options: [
          { ru: "5", kk: "5" },
          { ru: "3", kk: "3" },
          { ru: "True", kk: "True" },
          { ru: "False", kk: "False" }
        ],
        correct: 2
      },
      {
        q: { ru: "Как правильно написать цикл while?", kk: "while циклін қалай дұрыс жазуға болады?" },
        options: [
          { ru: "while x < 10: ...", kk: "while x < 10: ..." },
          { ru: "while (x < 10) { ... }", kk: "while (x < 10) { ... }" },
          { ru: "loop x < 10: ...", kk: "loop x < 10: ..." },
          { ru: "while x < 10 then ...", kk: "while x < 10 then ..." }
        ],
        correct: 0
      },
      {
        q: { ru: "Оператор else используется вместе с:", kk: "else операторы немен бірге қолданылады?" },
        options: [
          { ru: "Только с for", kk: "Тек for-мен" },
          { ru: "С if и иногда с циклами", kk: "if-пен және кейде циклдермен" },
          { ru: "Только с print", kk: "Тек print-пен" },
          { ru: "Ни с чем", kk: "Ештеңемен" }
        ],
        correct: 1
      }
    ]
  },
  // 5. Scratch
  {
    id: "sc1",
    topic: "scratch",
    title: { ru: "Scratch — Основы", kk: "Scratch — Негіздер" },
    questions: 5,
    items: [
      {
        q: { ru: "Что такое Scratch?", kk: "Scratch дегеніміз не?" },
        options: [
          { ru: "Язык программирования с блоками (визуальный)", kk: "Блоктармен бағдарламалау тілі (визуалды)" },
          { ru: "Текстовый редактор", kk: "Мәтіндік редактор" },
          { ru: "Операционная система", kk: "Операциялық жүйе" },
          { ru: "Браузер", kk: "Браузер" }
        ],
        correct: 0
      },
      {
        q: { ru: "Как называется объект в Scratch, которым мы управляем?", kk: "Scratch-те біз басқаратын объектінің атауы қандай?" },
        options: [
          { ru: "Спрайт", kk: "Спрайт" },
          { ru: "Файл", kk: "Файл" },
          { ru: "Папка", kk: "Қалта" },
          { ru: "Процессор", kk: "Процессор" }
        ],
        correct: 0
      },
      {
        q: { ru: "Блоки в Scratch соединяются как:", kk: "Scratch-те блоктар қалай біріктіріледі?" },
        options: [
          { ru: "Пазлы / конструктор", kk: "Пазл / конструктор сияқты" },
          { ru: "Только текстом", kk: "Тек мәтінмен" },
          { ru: "С помощью мыши нельзя", kk: "Тінтуірмен мүмкін емес" },
          { ru: "Только через код", kk: "Тек код арқылы" }
        ],
        correct: 0
      },
      {
        q: { ru: "Блок «когда щёлкнут по зелёному флажку» запускает:", kk: "«Жасыл жалаушаны басқанда» блогы не істейді?" },
        options: [
          { ru: "Только звук", kk: "Тек дыбыс" },
          { ru: "Скрипт (программу) при старте", kk: "Бастау кезінде скриптті (бағдарламаны)" },
          { ru: "Удаление спрайта", kk: "Спрайтты жою" },
          { ru: "Закрытие Scratch", kk: "Scratch-ті жабу" }
        ],
        correct: 1
      },
      {
        q: { ru: "В Scratch можно создавать:", kk: "Scratch-те не жасауға болады?" },
        options: [
          { ru: "Только тексты", kk: "Тек мәтіндер" },
          { ru: "Игры, анимации и интерактивные истории", kk: "Ойындар, анимациялар және интерактивті әңгімелер" },
          { ru: "Только таблицы", kk: "Тек кестелер" },
          { ru: "Операционные системы", kk: "Операциялық жүйелер" }
        ],
        correct: 1
      }
    ]
  },
  // 6. HTML
  {
    id: "html1",
    topic: "html",
    title: { ru: "HTML — Основы", kk: "HTML — Негіздер" },
    questions: 5,
    items: [
      {
        q: { ru: "Что означает HTML?", kk: "HTML нені білдіреді?" },
        options: [
          { ru: "Hyper Text Markup Language", kk: "Hyper Text Markup Language" },
          { ru: "High Tech Modern Language", kk: "High Tech Modern Language" },
          { ru: "Home Tool Markup Language", kk: "Home Tool Markup Language" },
          { ru: "Hyperlinks and Text Markup", kk: "Hyperlinks and Text Markup" }
        ],
        correct: 0
      },
      {
        q: { ru: "Какой тег используется для создания заголовка первого уровня?", kk: "Бірінші деңгейлі тақырып жасау үшін қай тег қолданылады?" },
        options: [
          { ru: "<title>", kk: "<title>" },
          { ru: "<h1>", kk: "<h1>" },
          { ru: "<head>", kk: "<head>" },
          { ru: "<p>", kk: "<p>" }
        ],
        correct: 1
      },
      {
        q: { ru: "Какой тег создаёт ссылку?", kk: "Қай тег сілтеме жасайды?" },
        options: [
          { ru: "<link>", kk: "<link>" },
          { ru: "<a>", kk: "<a>" },
          { ru: "<href>", kk: "<href>" },
          { ru: "<url>", kk: "<url>" }
        ],
        correct: 1
      },
      {
        q: { ru: "Где правильно размещать тег <title>?", kk: "<title> тегін қайда дұрыс орналастыру керек?" },
        options: [
          { ru: "Внутри <body>", kk: "<body> ішінде" },
          { ru: "Внутри <head>", kk: "<head> ішінде" },
          { ru: "После </html>", kk: "</html> кейін" },
          { ru: "В любом месте", kk: "Кез келген жерде" }
        ],
        correct: 1
      },
      {
        q: { ru: "Какой тег используется для абзаца текста?", kk: "Мәтін абзацы үшін қай тег қолданылады?" },
        options: [
          { ru: "<div>", kk: "<div>" },
          { ru: "<span>", kk: "<span>" },
          { ru: "<p>", kk: "<p>" },
          { ru: "<br>", kk: "<br>" }
        ],
        correct: 2
      }
    ]
  },
  // 7. CSS
  {
    id: "css1",
    topic: "css",
    title: { ru: "CSS — Основы стилей", kk: "CSS — Стильдер негіздері" },
    questions: 5,
    items: [
      {
        q: { ru: "Что такое CSS?", kk: "CSS дегеніміз не?" },
        options: [
          { ru: "Язык программирования", kk: "Бағдарламалау тілі" },
          { ru: "Язык стилей для оформления веб-страниц", kk: "Веб-беттерді безендіруге арналған стиль тілі" },
          { ru: "База данных", kk: "Дерекқор" },
          { ru: "Операционная система", kk: "Операциялық жүйе" }
        ],
        correct: 1
      },
      {
        q: { ru: "Как изменить цвет текста в CSS?", kk: "CSS-те мәтіннің түсін қалай өзгертуге болады?" },
        options: [
          { ru: "text-color: red;", kk: "text-color: red;" },
          { ru: "color: red;", kk: "color: red;" },
          { ru: "font-color: red;", kk: "font-color: red;" },
          { ru: "bgcolor: red;", kk: "bgcolor: red;" }
        ],
        correct: 1
      },
      {
        q: { ru: "Как подключить внешний CSS-файл?", kk: "Сыртқы CSS файлын қалай қосуға болады?" },
        options: [
          { ru: "<style src=\"style.css\">", kk: "<style src=\"style.css\">" },
          { ru: "<link rel=\"stylesheet\" href=\"style.css\">", kk: "<link rel=\"stylesheet\" href=\"style.css\">" },
          { ru: "<css href=\"style.css\">", kk: "<css href=\"style.css\">" },
          { ru: "<script src=\"style.css\">", kk: "<script src=\"style.css\">" }
        ],
        correct: 1
      },
      {
        q: { ru: "Свойство background-color отвечает за:", kk: "background-color қасиеті не үшін жауап береді?" },
        options: [
          { ru: "Цвет текста", kk: "Мәтін түсі" },
          { ru: "Цвет фона", kk: "Фон түсі" },
          { ru: "Размер шрифта", kk: "Қаріп өлшемі" },
          { ru: "Отступы", kk: "Шегіністер" }
        ],
        correct: 1
      },
      {
        q: { ru: "Как выбрать все элементы с классом «box»?", kk: "«box» класы бар барлық элементтерді қалай таңдауға болады?" },
        options: [
          { ru: "#box", kk: "#box" },
          { ru: ".box", kk: ".box" },
          { ru: "box", kk: "box" },
          { ru: "*box", kk: "*box" }
        ],
        correct: 1
      }
    ]
  },
  // 8. Алгоритмы
  {
    id: "algo1",
    topic: "algo",
    title: { ru: "Алгоритмы и блок-схемы", kk: "Алгоритмдер және блок-схемалар" },
    questions: 5,
    items: [
      {
        q: { ru: "Что такое алгоритм?", kk: "Алгоритм дегеніміз не?" },
        options: [
          { ru: "Компьютерная игра", kk: "Компьютерлік ойын" },
          { ru: "Последовательность действий для решения задачи", kk: "Тапсырманы шешуге арналған әрекеттер тізбегі" },
          { ru: "Тип файла", kk: "Файл түрі" },
          { ru: "Название программы", kk: "Бағдарлама атауы" }
        ],
        correct: 1
      },
      {
        q: { ru: "Какой фигурой в блок-схеме обозначают начало и конец?", kk: "Блок-схемада бастау мен аяқтау қай фигурамен белгіленеді?" },
        options: [
          { ru: "Прямоугольник", kk: "Тіктөртбұрыш" },
          { ru: "Ромб", kk: "Ромб" },
          { ru: "Овал (эллипс)", kk: "Сопақша (эллипс)" },
          { ru: "Параллелограмм", kk: "Параллелограмм" }
        ],
        correct: 2
      },
      {
        q: { ru: "Ромб в блок-схеме обычно означает:", kk: "Блок-схемадағы ромб әдетте нені білдіреді?" },
        options: [
          { ru: "Действие", kk: "Әрекет" },
          { ru: "Условие (выбор)", kk: "Шарт (таңдау)" },
          { ru: "Ввод данных", kk: "Деректерді енгізу" },
          { ru: "Конец", kk: "Аяқтау" }
        ],
        correct: 1
      },
      {
        q: { ru: "Линейный алгоритм — это алгоритм:", kk: "Сызықтық алгоритм — бұл:" },
        options: [
          { ru: "С ветвлениями", kk: "Тармақталуы бар" },
          { ru: "С циклами", kk: "Циклдері бар" },
          { ru: "Без ветвлений и циклов (последовательный)", kk: "Тармақталу мен циклсіз (тізбекті)" },
          { ru: "Только с условиями", kk: "Тек шарттары бар" }
        ],
        correct: 2
      },
      {
        q: { ru: "Свойство алгоритма «дискретность» означает:", kk: "Алгоритмнің «дискреттілік» қасиеті нені білдіреді?" },
        options: [
          { ru: "Алгоритм должен быть понятен человеку", kk: "Алгоритм адамға түсінікті болуы керек" },
          { ru: "Алгоритм разбит на отдельные шаги", kk: "Алгоритм жеке қадамдарға бөлінген" },
          { ru: "Алгоритм всегда заканчивается", kk: "Алгоритм әрқашан аяқталады" },
          { ru: "Алгоритм даёт правильный результат", kk: "Алгоритм дұрыс нәтиже береді" }
        ],
        correct: 1
      }
    ]
  },
  // 9. Интернет
  {
    id: "net1",
    topic: "internet",
    title: { ru: "Интернет и сети", kk: "Интернет және желілер" },
    questions: 5,
    items: [
      {
        q: { ru: "Что означает WWW?", kk: "WWW нені білдіреді?" },
        options: [
          { ru: "World Wide Web", kk: "World Wide Web" },
          { ru: "World Web Wide", kk: "World Web Wide" },
          { ru: "Web World Wide", kk: "Web World Wide" },
          { ru: "Wide World Web", kk: "Wide World Web" }
        ],
        correct: 0
      },
      {
        q: { ru: "Браузер — это программа для:", kk: "Браузер — бұл бағдарлама:" },
        options: [
          { ru: "Редактирования текста", kk: "Мәтінді өңдеу үшін" },
          { ru: "Просмотра веб-страниц", kk: "Веб-беттерді көру үшін" },
          { ru: "Создания таблиц", kk: "Кестелер жасау үшін" },
          { ru: "Установки Windows", kk: "Windows орнату үшін" }
        ],
        correct: 1
      },
      {
        q: { ru: "Что такое URL?", kk: "URL дегеніміз не?" },
        options: [
          { ru: "Адрес веб-страницы в интернете", kk: "Интернеттегі веб-беттің мекенжайы" },
          { ru: "Название файла", kk: "Файл атауы" },
          { ru: "Тип процессора", kk: "Процессор түрі" },
          { ru: "Операционная система", kk: "Операциялық жүйе" }
        ],
        correct: 0
      },
      {
        q: { ru: "Для безопасного соединения на сайте используется протокол:", kk: "Сайтта қауіпсіз қосылым үшін қандай протокол қолданылады?" },
        options: [
          { ru: "HTTP", kk: "HTTP" },
          { ru: "HTTPS", kk: "HTTPS" },
          { ru: "FTP", kk: "FTP" },
          { ru: "SMTP", kk: "SMTP" }
        ],
        correct: 1
      },
      {
        q: { ru: "Поисковая система нужна для:", kk: "Іздеу жүйесі не үшін керек?" },
        options: [
          { ru: "Создания сайтов", kk: "Сайттар жасау үшін" },
          { ru: "Поиска информации в интернете", kk: "Интернеттен ақпарат іздеу үшін" },
          { ru: "Установки программ", kk: "Бағдарламалар орнату үшін" },
          { ru: "Рисования", kk: "Сурет салу үшін" }
        ],
        correct: 1
      }
    ]
  },
  // 10. ОС и файлы + безопасность
  {
    id: "os1",
    topic: "os",
    title: { ru: "Файлы, папки и безопасность", kk: "Файлдар, қалталар және қауіпсіздік" },
    questions: 5,
    items: [
      {
        q: { ru: "Что такое файл?", kk: "Файл дегеніміз не?" },
        options: [
          { ru: "Папка на компьютере", kk: "Компьютердегі қалта" },
          { ru: "Именованная область данных на диске", kk: "Дискідегі атауы бар деректер аймағы" },
          { ru: "Программа Windows", kk: "Windows бағдарламасы" },
          { ru: "Монитор", kk: "Монитор" }
        ],
        correct: 1
      },
      {
        q: { ru: "Расширение файла .txt обычно означает:", kk: ".txt файл кеңейтімі әдетте нені білдіреді?" },
        options: [
          { ru: "Изображение", kk: "Сурет" },
          { ru: "Текстовый документ", kk: "Мәтіндік құжат" },
          { ru: "Видео", kk: "Бейне" },
          { ru: "Программу", kk: "Бағдарлама" }
        ],
        correct: 1
      },
      {
        q: { ru: "Пароль должен быть:", kk: "Құпия сөз қандай болуы керек?" },
        options: [
          { ru: "Очень коротким и простым", kk: "Өте қысқа және қарапайым" },
          { ru: "Сложным, длинным и уникальным", kk: "Күрделі, ұзын және бірегей" },
          { ru: "Одинаковым везде", kk: "Барлық жерде бірдей" },
          { ru: "Только цифрами", kk: "Тек сандардан тұруы керек" }
        ],
        correct: 1
      },
      {
        q: { ru: "Что такое фишинг?", kk: "Фишинг дегеніміз не?" },
        options: [
          { ru: "Вид спорта", kk: "Спорт түрі" },
          { ru: "Мошенничество с целью получить личные данные", kk: "Жеке деректерді алуға бағытталған алаяқтық" },
          { ru: "Тип антивируса", kk: "Антивирус түрі" },
          { ru: "Способ ускорения компьютера", kk: "Компьютерді жылдамдату тәсілі" }
        ],
        correct: 1
      },
      {
        q: { ru: "Чтобы защитить компьютер, рекомендуется:", kk: "Компьютерді қорғау үшін ұсынылады:" },
        options: [
          { ru: "Отключить все обновления", kk: "Барлық жаңартуларды өшіру" },
          { ru: "Использовать антивирус и не открывать подозрительные ссылки", kk: "Антивирус қолдану және күдікті сілтемелерді ашпау" },
          { ru: "Сообщать пароль друзьям", kk: "Құпия сөзді достарға айту" },
          { ru: "Скачивать всё подряд", kk: "Барлығын жүктеу" }
        ],
        correct: 1
      }
    ]
  }
];

// ========== Sample Plans (focused more on informatics) ==========
const samplePlans = [
  {
    id: "p1",
    title: { ru: "ҚМЖ Информатика 5 класс — Устройство компьютера", kk: "ҚМЖ Информатика 5 сынып — Компьютер құрылғылары" },
    class: "5",
    subject: "informatics",
    type: "sample",
    fileName: "kmzh_inf_5_hardware.pdf"
  },
  {
    id: "p2",
    title: { ru: "ҚМЖ Информатика 6 класс — Scratch", kk: "ҚМЖ Информатика 6 сынып — Scratch" },
    class: "6",
    subject: "informatics",
    type: "sample",
    fileName: "kmzh_inf_6_scratch.pdf"
  },
  {
    id: "p3",
    title: { ru: "ҚМЖ Информатика 7 класс — HTML", kk: "ҚМЖ Информатика 7 сынып — HTML" },
    class: "7",
    subject: "informatics",
    type: "sample",
    fileName: "kmzh_inf_7_html.pdf"
  },
  {
    id: "p4",
    title: { ru: "ҚМЖ Информатика 8 класс — Python основы", kk: "ҚМЖ Информатика 8 сынып — Python негіздері" },
    class: "8",
    subject: "informatics",
    type: "sample",
    fileName: "kmzh_inf_8_python.pdf"
  },
  {
    id: "p5",
    title: { ru: "ҚМЖ Информатика 9 класс — CSS и веб", kk: "ҚМЖ Информатика 9 сынып — CSS және веб" },
    class: "9",
    subject: "informatics",
    type: "sample",
    fileName: "kmzh_inf_9_css.pdf"
  }
];

// ========== State ==========
let currentFilter = "all";
let currentTest = null;

// ========== DOM ==========
const testsGrid = document.getElementById("testsGrid");
const plansGrid = document.getElementById("plansGrid");
const testModal = document.getElementById("testModal");
const uploadModal = document.getElementById("uploadModal");

// ========== Language ==========
document.querySelectorAll(".lang-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    currentLang = btn.dataset.lang;
    localStorage.setItem("eduLang", currentLang);
    document.querySelectorAll(".lang-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    applyTranslations();
  });
});

document.querySelectorAll(".lang-btn").forEach(btn => {
  btn.classList.toggle("active", btn.dataset.lang === currentLang);
});

// ========== Navigation ==========
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
    if (link.closest(".nav")) link.classList.add("active");
    document.getElementById("mobileMenu").classList.remove("open");
  });
});

document.getElementById("burger").addEventListener("click", () => {
  document.getElementById("mobileMenu").classList.toggle("open");
});

// ========== Render Tests ==========
function getTopicLabel(topic) {
  const map = {
    hardware: t("filter_hardware"),
    python: t("filter_python"),
    scratch: t("filter_scratch"),
    html: t("filter_html"),
    css: t("filter_css"),
    algo: t("filter_algo"),
    internet: t("filter_internet"),
    os: t("filter_os")
  };
  return map[topic] || topic;
}

function renderTests() {
  const filtered = currentFilter === "all"
    ? testsData
    : testsData.filter(test => test.topic === currentFilter);

  testsGrid.innerHTML = filtered.map(test => `
    <div class="test-card">
      <span class="badge">${getTopicLabel(test.topic)}</span>
      <h4>${test.title[currentLang]}</h4>
      <p class="meta">${test.questions} ${t("questions")}</p>
      <button class="btn btn-primary" style="margin-top:8px;" onclick="openTest('${test.id}')">${t("start")}</button>
    </div>
  `).join("");
}

document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.topic;
    renderTests();
  });
});

// ========== Test Modal ==========
function openTest(id) {
  currentTest = testsData.find(t => t.id === id);
  if (!currentTest) return;

  document.getElementById("testTitle").textContent = currentTest.title[currentLang];
  const body = document.getElementById("testBody");
  body.innerHTML = currentTest.items.map((item, i) => `
    <div class="question" data-index="${i}">
      <div class="question-text">${i + 1}. ${item.q[currentLang]}</div>
      <div class="options">
        ${item.options.map((opt, j) => `
          <label class="option">
            <input type="radio" name="q${i}" value="${j}">
            <span>${opt[currentLang]}</span>
          </label>
        `).join("")}
      </div>
    </div>
  `).join("");

  document.getElementById("testResult").style.display = "none";
  document.getElementById("submitTest").style.display = "inline-flex";
  document.getElementById("restartTest").style.display = "none";
  testModal.classList.add("open");
}

document.getElementById("closeTest").addEventListener("click", () => {
  testModal.classList.remove("open");
});

document.getElementById("submitTest").addEventListener("click", () => {
  if (!currentTest) return;
  let correct = 0;
  const questions = document.querySelectorAll("#testBody .question");

  questions.forEach((qEl, i) => {
    const selected = qEl.querySelector(`input[name="q${i}"]:checked`);
    const options = qEl.querySelectorAll(".option");
    options.forEach(o => o.classList.remove("correct", "wrong"));

    if (selected) {
      const val = parseInt(selected.value);
      if (val === currentTest.items[i].correct) {
        correct++;
        options[val].classList.add("correct");
      } else {
        options[val].classList.add("wrong");
        options[currentTest.items[i].correct].classList.add("correct");
      }
    } else {
      options[currentTest.items[i].correct].classList.add("correct");
    }
  });

  const resultEl = document.getElementById("testResult");
  const total = currentTest.items.length;
  const percent = Math.round((correct / total) * 100);
  resultEl.style.display = "block";
  resultEl.className = "test-result " + (percent >= 60 ? "good" : "bad");
  resultEl.textContent = `${t("result_text")} ${correct} ${t("of")} ${total} (${percent}%) — ${t("correct")}`;

  document.getElementById("submitTest").style.display = "none";
  document.getElementById("restartTest").style.display = "inline-flex";
});

document.getElementById("restartTest").addEventListener("click", () => {
  if (currentTest) openTest(currentTest.id);
});

// ========== Plans ==========
function getUserPlans() {
  try {
    return JSON.parse(localStorage.getItem("eduUserPlans") || "[]");
  } catch {
    return [];
  }
}

function saveUserPlans(plans) {
  localStorage.setItem("eduUserPlans", JSON.stringify(plans));
}

function renderPlans() {
  const classFilter = document.getElementById("classFilter").value;
  const subjectFilter = document.getElementById("subjectFilter").value;
  const userPlans = getUserPlans();

  let all = [
    ...samplePlans.map(p => ({ ...p, source: "sample" })),
    ...userPlans.map(p => ({ ...p, source: "user" }))
  ];

  if (classFilter !== "all") {
    all = all.filter(p => p.class === classFilter);
  }
  if (subjectFilter !== "all") {
    all = all.filter(p => p.subject === subjectFilter);
  }

  if (all.length === 0) {
    plansGrid.innerHTML = `<div class="empty-state">${t("no_plans")}</div>`;
    return;
  }

  const subjectNames = {
    math: t("filter_math"),
    kazakh: t("filter_kazakh"),
    history: t("filter_history"),
    informatics: t("filter_inf"),
    physics: t("filter_physics")
  };

  plansGrid.innerHTML = all.map(plan => {
    const title = typeof plan.title === "object" ? plan.title[currentLang] : plan.title;
    const isUser = plan.source === "user";
    return `
      <div class="plan-card">
        <div class="plan-badges">
          <span class="badge">${plan.class} ${currentLang === "kk" ? "сынып" : "класс"}</span>
          <span class="badge subject">${subjectNames[plan.subject] || plan.subject}</span>
          ${isUser ? `<span class="badge">${t("uploaded")}</span>` : `<span class="badge">${t("sample")}</span>`}
        </div>
        <h4>${title}</h4>
        <div class="plan-meta">${plan.fileName || "—"}</div>
        <div class="plan-actions">
          ${isUser
            ? `<button class="btn btn-sm btn-secondary" onclick="downloadUserPlan('${plan.id}')">${t("download")}</button>
               <button class="btn btn-sm btn-danger" onclick="deleteUserPlan('${plan.id}')">${t("delete")}</button>`
            : `<button class="btn btn-sm btn-secondary" onclick="alert('${currentLang === "kk" ? "Бұл мысал файлы. Нақты файлды өзіңіз жүктей аласыз." : "Это пример. Реальный файл вы можете загрузить сами."}')">${t("download")}</button>`
          }
        </div>
      </div>
    `;
  }).join("");
}

document.getElementById("classFilter").addEventListener("change", renderPlans);
document.getElementById("subjectFilter").addEventListener("change", renderPlans);

// Upload
document.getElementById("openUpload").addEventListener("click", () => {
  uploadModal.classList.add("open");
});

document.getElementById("closeUpload").addEventListener("click", () => {
  uploadModal.classList.remove("open");
});

document.getElementById("uploadForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("planTitle").value.trim();
  const cls = document.getElementById("planClass").value;
  const subject = document.getElementById("planSubject").value;
  const fileInput = document.getElementById("planFile");
  const file = fileInput.files[0];

  if (!title || !file) return;

  const reader = new FileReader();
  reader.onload = () => {
    const plans = getUserPlans();
    plans.push({
      id: "u" + Date.now(),
      title: title,
      class: cls,
      subject: subject,
      fileName: file.name,
      dataUrl: reader.result,
      type: "user"
    });
    saveUserPlans(plans);
    uploadModal.classList.remove("open");
    e.target.reset();
    renderPlans();
  };
  reader.readAsDataURL(file);
});

function downloadUserPlan(id) {
  const plans = getUserPlans();
  const plan = plans.find(p => p.id === id);
  if (!plan || !plan.dataUrl) return;
  const a = document.createElement("a");
  a.href = plan.dataUrl;
  a.download = plan.fileName || "plan.pdf";
  a.click();
}

function deleteUserPlan(id) {
  let plans = getUserPlans();
  plans = plans.filter(p => p.id !== id);
  saveUserPlans(plans);
  renderPlans();
}

// Close modals on backdrop
[testModal, uploadModal].forEach(modal => {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });
});

// ========== Init ==========
applyTranslations();
renderTests();
renderPlans();
