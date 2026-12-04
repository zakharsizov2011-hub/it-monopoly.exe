"use strict";

const TOKEN_NAMES = ["Игрок 1", "Игрок 2", "Игрок 3", "Игрок 4"];
const PLAYER_COLORS = ["#ff5555", "#4488ff", "#44cc44", "#ffcc44"];

// ==================== ТЕМЫ (полные данные) ====================
const THEMES = {
  it: {
    id: "it", title: "IT-МОНОПОЛИЯ", subtitle: "// CORPORATE BATTLE", startMoney: 1500, icon: "💻",
    buildingLevel1: { name: "Сервер", emoji: "🖥" }, buildingLevel2: { name: "Дата-центр", emoji: "🏢" },
    board: [
      { name: "🚀 СТАРТ", type: "corner", color: "#2d3238" },
      { name: "HONOR", type: "company", price: 60, rent: 4, color: "#8b4513", group: "Коричневый", difficulty: 1 },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "XIAOMI", type: "company", price: 60, rent: 6, color: "#8b4513", group: "Коричневый", difficulty: 1 },
      { name: "🧾 НАЛОГ", type: "tax", color: "#2d3238" },
      { name: "CISCO", type: "company", price: 100, rent: 10, color: "#87ceeb", group: "Голубой", difficulty: 1 },
      { name: "🌐 VPN", type: "vpn", color: "#ff8c00" },
      { name: "RED HAT", type: "company", price: 100, rent: 10, color: "#87ceeb", group: "Голубой", difficulty: 2 },
      { name: "UBUNTU", type: "company", price: 120, rent: 12, color: "#87ceeb", group: "Голубой", difficulty: 2 },
      { name: "⚔️ DDoS", type: "ddos", color: "#ff8c00" },
      { name: "AMD", type: "company", price: 140, rent: 14, color: "#ff69b4", group: "Розовый", difficulty: 2 },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "INTEL", type: "company", price: 140, rent: 14, color: "#ff69b4", group: "Розовый", difficulty: 2 },
      { name: "LENOVO", type: "company", price: 160, rent: 16, color: "#ff69b4", group: "Розовый", difficulty: 2 },
      { name: "🔒 SANDBOX", type: "sandbox", color: "#2d3238" },
      { name: "SAMSUNG", type: "company", price: 180, rent: 18, color: "#ffa500", group: "Оранжевый", difficulty: 2 },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "ASUS", type: "company", price: 180, rent: 18, color: "#ffa500", group: "Оранжевый", difficulty: 2 },
      { name: "💥 БАГ", type: "bug", color: "#ff8c00" },
      { name: "YANDEX", type: "company", price: 200, rent: 20, color: "#ff0000", group: "Красный", difficulty: 2 },
      { name: "🏆 ХАКАТОН", type: "hackathon", color: "#2d3238" },
      { name: "VK TECH", type: "company", price: 200, rent: 20, color: "#ff0000", group: "Красный", difficulty: 2 },
      { name: "OZON", type: "company", price: 220, rent: 22, color: "#ff0000", group: "Красный", difficulty: 3 },
      { name: "🐧 OPEN SRC", type: "opensource", color: "#ff8c00" },
      { name: "KASPERSKY", type: "company", price: 240, rent: 24, color: "#ffd700", group: "Жёлтый", difficulty: 3 },
      { name: "HUAWEI", type: "company", price: 260, rent: 26, color: "#ffd700", group: "Жёлтый", difficulty: 3 },
      { name: "MICROSOFT", type: "company", price: 280, rent: 28, color: "#ffd700", group: "Жёлтый", difficulty: 3 },
      { name: "ORACLE", type: "company", price: 300, rent: 30, color: "#228b22", group: "Зелёный", difficulty: 3 },
      { name: "IBM", type: "company", price: 320, rent: 32, color: "#228b22", group: "Зелёный", difficulty: 3 },
      { name: "NVIDIA", type: "company", price: 350, rent: 35, color: "#1e3a8a", group: "Тёмно-синий", difficulty: 3 },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🏁 ФИНИШ", type: "corner", color: "#2d3238" }
    ],
    questions: {
      1: [
        { q: "Сколько бит в байте?", opts: ["A) 4", "B) 8", "C) 16", "D) 10"], ans: "B" },
        { q: "Что такое CPU?", opts: ["A) Видеокарта", "B) БП", "C) Процессор", "D) Сетевая карта"], ans: "C" },
        { q: "Что теряет данные при выключении?", opts: ["A) SSD", "B) RAM", "C) HDD", "D) Flash"], ans: "B" },
        { q: "Команда Linux: список файлов?", opts: ["A) cd", "B) pwd", "C) ls", "D) rm"], ans: "C" },
        { q: "Порт HTTP?", opts: ["A) 21", "B) 22", "C) 80", "D) 443"], ans: "C" },
        { q: "Что такое LAN?", opts: ["A) Локальная сеть", "B) Большая сеть", "C) Канал", "D) Приложение"], ans: "A" },
        { q: "Порт SSH?", opts: ["A) 21", "B) 22", "C) 80", "D) 443"], ans: "B" },
        { q: "Что такое AI?", opts: ["A) Искусственный интеллект", "B) Авто-ввод", "C) Интерфейс", "D) Число"], ans: "A" },
        { q: "Что такое DNS?", opts: ["A) Протокол файлов", "B) Доменные имена", "C) Язык", "D) Память"], ans: "B" },
        { q: "Маска /24?", opts: ["A) 255.0.0.0", "B) 255.255.0.0", "C) 255.255.255.0", "D) 255.255.255.255"], ans: "C" },
        { q: "Что делает ping?", opts: ["A) Копирует", "B) Проверяет доступность", "C) Удаляет", "D) Меняет"], ans: "B" },
        { q: "Что такое RAM?", opts: ["A) Постоянная", "B) Оперативная", "C) Видео", "D) Кэш"], ans: "B" }
      ],
      2: [
        { q: "Система счисления в процессоре?", opts: ["A) 10-я", "B) 8-я", "C) 2-я", "D) 16-я"], ans: "C" },
        { q: "Права root в Linux?", opts: ["A) admin", "B) sudo", "C) rootgo", "D) access"], ans: "B" },
        { q: "Пакетный менеджер Ubuntu?", opts: ["A) yum", "B) apt", "C) pacman", "D) brew"], ans: "B" },
        { q: "Атака потоком запросов?", opts: ["A) Фишинг", "B) DDoS", "C) Брутфорс", "D) Сниффинг"], ans: "B" },
        { q: "IP и маска интерфейса?", opts: ["A) ifconfig", "B) lsblk", "C) df", "D) uname"], ans: "A" },
        { q: "Файл hosts в Windows?", opts: ["A) boot.ini", "B) hosts", "C) autoexec", "D) config"], ans: "B" },
        { q: "SQL: выборка?", opts: ["A) INSERT", "B) UPDATE", "C) SELECT", "D) DELETE"], ans: "C" },
        { q: "Что такое DHCP?", opts: ["A) Файлы", "B) Авто-IP", "C) Язык", "D) Память"], ans: "B" },
        { q: "Порт HTTPS?", opts: ["A) 25", "B) 53", "C) 80", "D) 443"], ans: "D" },
        { q: "Что делает grep?", opts: ["A) Ищет", "B) Удаляет", "C) Копирует", "D) Меняет"], ans: "A" },
        { q: "Уровень OSI для IP?", opts: ["A) 1", "B) 2", "C) 3", "D) 7"], ans: "C" },
        { q: "Что такое VPN?", opts: ["A) Частная сеть", "B) Файлы", "C) Язык", "D) База"], ans: "A" }
      ],
      3: [
        { q: "Шифрование в HTTPS?", opts: ["A) MD5", "B) AES", "C) SHA-1", "D) DES"], ans: "B" },
        { q: "Что такое CIDR?", opts: ["A) Классовая маршрутизация", "B) Общий маршрут", "C) Центральный", "D) Интерфейс"], ans: "A" },
        { q: "Открытые порты Linux?", opts: ["A) netstat -tuln", "B) ls", "C) df", "D) uname"], ans: "A" },
        { q: "Что такое RAID 1?", opts: ["A) Чередование", "B) Зеркало", "C) Чётность", "D) Гибрид"], ans: "B" },
        { q: "Уровень OSI для шифрования?", opts: ["A) 3", "B) 4", "C) 6", "D) 7"], ans: "C" },
        { q: "Что такое BGP?", opts: ["A) Маршрутизация", "B) База", "C) Язык", "D) Кодек"], ans: "A" },
        { q: "Атака подмены DNS?", opts: ["A) DDoS", "B) DNS-спуфинг", "C) Брутфорс", "D) SQL"], ans: "B" },
        { q: "ACID в БД?", opts: ["A) Свойства транзакций", "B) Индекс", "C) Язык", "D) Формат"], ans: "A" },
        { q: "Синхронизация времени?", opts: ["A) HTTP", "B) NTP", "C) SMTP", "D) FTP"], ans: "B" },
        { q: "Что такое NAT?", opts: ["A) Адресация", "B) Шифрование", "C) Язык", "D) Формат"], ans: "A" },
        { q: "Цифровые подписи?", opts: ["A) RSA", "B) MD5", "C) Base64", "D) XOR"], ans: "A" },
        { q: "Что такое SLA?", opts: ["A) Соглашение об уровне", "B) Нагрузка", "C) Лицензия", "D) Доступ"], ans: "A" }
      ]
    },
    chance: [["💾 Утечка: −$150", -150], ["🚀 Инвестиции: +$300", 300], ["🐛 Баг: +$100", 100], ["⚡ Ремонт: −$200", -200], ["🏅 Тендер: +$250", 250], ["🔒 Взлом: −$180", -180], ["💡 Патент: +$200", 200], ["📉 Акции: −$120", -120]],
    treasury: [["💰 Дивиденды: +$80", 80], ["🧾 Налог: −$100", -100], ["🎁 Бонус: +$60", 60], ["🛠 Рефакторинг: −$90", -90], ["📈 Трафик: +$70", 70], ["🔧 Оборудование: −$110", -110]]
  },
  geography: {
    id: "geography", title: "ГЕО-МОНОПОЛИЯ", subtitle: "// WORLD TOUR", startMoney: 1500, icon: "🌍",
    buildingLevel1: { name: "Отель", emoji: "🏨" }, buildingLevel2: { name: "Мегаполис", emoji: "🏙" },
    board: [
      { name: "🌍 СТАРТ", type: "corner", color: "#2d3238" },
      { name: "🇵🇹 ПОРТУГАЛИЯ", type: "company", price: 60, rent: 4, color: "#8b4513", group: "Коричневый", difficulty: 1 },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🇬🇷 ГРЕЦИЯ", type: "company", price: 60, rent: 6, color: "#8b4513", group: "Коричневый", difficulty: 1 },
      { name: "🧾 НАЛОГ", type: "tax", color: "#2d3238" },
      { name: "🇪🇬 ЕГИПЕТ", type: "company", price: 100, rent: 10, color: "#87ceeb", group: "Голубой", difficulty: 1 },
      { name: "✈️ ВИЗА", type: "visa", color: "#ff8c00" },
      { name: "🇹🇷 ТУРЦИЯ", type: "company", price: 100, rent: 10, color: "#87ceeb", group: "Голубой", difficulty: 2 },
      { name: "🇹🇭 ТАИЛАНД", type: "company", price: 120, rent: 12, color: "#87ceeb", group: "Голубой", difficulty: 2 },
      { name: "🚫 САНКЦИИ", type: "sanctions", color: "#ff8c00" },
      { name: "🇪🇸 ИСПАНИЯ", type: "company", price: 140, rent: 14, color: "#ff69b4", group: "Розовый", difficulty: 2 },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🇮🇹 ИТАЛИЯ", type: "company", price: 140, rent: 14, color: "#ff69b4", group: "Розовый", difficulty: 2 },
      { name: "🇫🇷 ФРАНЦИЯ", type: "company", price: 160, rent: 16, color: "#ff69b4", group: "Розовый", difficulty: 2 },
      { name: "🏝 ОСТРОВ", type: "island", color: "#2d3238" },
      { name: "🇬🇧 ВЕЛИКОБРИТАНИЯ", type: "company", price: 180, rent: 18, color: "#ffa500", group: "Оранжевый", difficulty: 2 },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🇩🇪 ГЕРМАНИЯ", type: "company", price: 180, rent: 18, color: "#ffa500", group: "Оранжевый", difficulty: 2 },
      { name: "🌋 ЗЕМЛЕТРЯСЕНИЕ", type: "earthquake", color: "#ff8c00" },
      { name: "🇯🇵 ЯПОНИЯ", type: "company", price: 200, rent: 20, color: "#ff0000", group: "Красный", difficulty: 2 },
      { name: "🏆 ТУРНИР", type: "tournament", color: "#2d3238" },
      { name: "🇨🇳 КИТАЙ", type: "company", price: 200, rent: 20, color: "#ff0000", group: "Красный", difficulty: 2 },
      { name: "🇮🇳 ИНДИЯ", type: "company", price: 220, rent: 22, color: "#ff0000", group: "Красный", difficulty: 3 },
      { name: "🎭 КАРНАВАЛ", type: "carnival", color: "#ff8c00" },
      { name: "🇧🇷 БРАЗИЛИЯ", type: "company", price: 240, rent: 24, color: "#ffd700", group: "Жёлтый", difficulty: 3 },
      { name: "🇦🇺 АВСТРАЛИЯ", type: "company", price: 260, rent: 26, color: "#ffd700", group: "Жёлтый", difficulty: 3 },
      { name: "🇨🇦 КАНАДА", type: "company", price: 280, rent: 28, color: "#ffd700", group: "Жёлтый", difficulty: 3 },
      { name: "🇺🇸 США", type: "company", price: 300, rent: 30, color: "#228b22", group: "Зелёный", difficulty: 3 },
      { name: "🇷🇺 РОССИЯ", type: "company", price: 320, rent: 32, color: "#228b22", group: "Зелёный", difficulty: 3 },
      { name: "🌏 АВСТРАЛИЯ-2", type: "company", price: 350, rent: 35, color: "#1e3a8a", group: "Тёмно-синий", difficulty: 3 },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🏁 ФИНИШ", type: "corner", color: "#2d3238" }
    ],
    questions: {
      1: [
        { q: "Самый большой океан?", opts: ["A) Атлантический", "B) Индийский", "C) Тихий", "D) Северный"], ans: "C" },
        { q: "Столица Франции?", opts: ["A) Лондон", "B) Париж", "C) Берлин", "D) Мадрид"], ans: "B" },
        { q: "Самая длинная река?", opts: ["A) Амазонка", "B) Нил", "C) Янцзы", "D) Миссисипи"], ans: "B" },
        { q: "Сколько континентов?", opts: ["A) 5", "B) 6", "C) 7", "D) 8"], ans: "C" },
        { q: "Столица России?", opts: ["A) СПб", "B) Москва", "C) Казань", "D) Новосибирск"], ans: "B" },
        { q: "Где Эйфелева башня?", opts: ["A) Лондон", "B) Париж", "C) Рим", "D) Берлин"], ans: "B" },
        { q: "Самый большой материк?", opts: ["A) Африка", "B) Евразия", "C) С. Америка", "D) Антарктида"], ans: "B" },
        { q: "Столица Японии?", opts: ["A) Осака", "B) Токио", "C) Киото", "D) Хиросима"], ans: "B" },
        { q: "Самая большая страна?", opts: ["A) Канада", "B) Китай", "C) Россия", "D) США"], ans: "C" },
        { q: "Что такое экватор?", opts: ["A) Линия деления", "B) Полюс", "C) Горы", "D) Океан"], ans: "A" },
        { q: "Где пирамиды Гизы?", opts: ["A) Мексика", "B) Египет", "C) Индия", "D) Перу"], ans: "B" },
        { q: "Столица Италии?", opts: ["A) Милан", "B) Венеция", "C) Рим", "D) Неаполь"], ans: "C" }
      ],
      2: [
        { q: "Пролив между Европой и Азией?", opts: ["A) Босфор", "B) Гибралтар", "C) Магелланов", "D) Берингов"], ans: "A" },
        { q: "Самое глубокое озеро?", opts: ["A) Байкал", "B) Танганьика", "C) Каспийское", "D) Верхнее"], ans: "A" },
        { q: "Где Мачу-Пикчу?", opts: ["A) Мексика", "B) Перу", "C) Чили", "D) Бразилия"], ans: "B" },
        { q: "Климат Сахары?", opts: ["A) Тропический", "B) Умеренный", "C) Арктический", "D) Субтропический"], ans: "A" },
        { q: "Столица Австралии?", opts: ["A) Сидней", "B) Мельбурн", "C) Канберра", "D) Брисбен"], ans: "C" },
        { q: "Вулкан в Италии?", opts: ["A) Этна", "B) Фудзи", "C) Килиманджаро", "D) Эльбрус"], ans: "A" },
        { q: "Океан у Антарктиды?", opts: ["A) Тихий", "B) Южный", "C) Атлантический", "D) Индийский"], ans: "B" },
        { q: "Где Амазонка?", opts: ["A) Бразилия", "B) Аргентина", "C) Перу", "D) Колумбия"], ans: "A" },
        { q: "Столица Канады?", opts: ["A) Торонто", "B) Оттава", "C) Ванкувер", "D) Монреаль"], ans: "B" },
        { q: "Самая высокая гора?", opts: ["A) Эверест", "B) К2", "C) Эльбрус", "D) Килиманджаро"], ans: "A" },
        { q: "Что такое архипелаг?", opts: ["A) Группа островов", "B) Полуостров", "C) Залив", "D) Пролив"], ans: "A" },
        { q: "Где пирамиды Майя?", opts: ["A) Мексика", "B) Египет", "C) Перу", "D) Бразилия"], ans: "A" }
      ],
      3: [
        { q: "Канал между Средиземным и Красным?", opts: ["A) Панамский", "B) Суэцкий", "C) Кильский", "D) Коринфский"], ans: "B" },
        { q: "Что такое муссон?", opts: ["A) Сезонный ветер", "B) Течение", "C) Облака", "D) Осадки"], ans: "A" },
        { q: "Столица Монголии?", opts: ["A) Улан-Батор", "B) Астана", "C) Бишкек", "D) Ташкент"], ans: "A" },
        { q: "Тектоника плит?", opts: ["A) Движение плит", "B) Климат", "C) Вулканы", "D) Реки"], ans: "A" },
        { q: "Страна с максимумом часовых поясов?", opts: ["A) США", "B) Россия", "C) Китай", "D) Франция"], ans: "D" },
        { q: "Пролив между Азией и Америкой?", opts: ["A) Берингов", "B) Гибралтар", "C) Босфор", "D) Малаккский"], ans: "A" },
        { q: "Что такое эстуарий?", opts: ["A) Затопленное устье", "B) Перевал", "C) Ледник", "D) Плато"], ans: "A" },
        { q: "Что такое гейзер?", opts: ["A) Горячий источник", "B) Вулкан", "C) Ледник", "D) Озеро"], ans: "A" }
      ]
    },
    chance: [["🌪 Бедствие: −$150", -150], ["🏖 Туризм: +$300", 300], ["🛂 Визы: +$100", 100], ["🌊 Наводнение: −$200", -200], ["🏅 ЮНЕСКО: +$250", 250], ["🚫 Санкции: −$180", -180], ["💎 Ресурсы: +$200", 200], ["📉 Туризм: −$120", -120]],
    treasury: [["💰 Экспорт: +$80", 80], ["🧾 Пошлины: −$100", -100], ["🎁 Помощь: +$60", 60], ["🛠 Инфраструктура: −$90", -90], ["📈 ВВП: +$70", 70], ["🔧 Дороги: −$110", -110]]
  },
  math: {
    id: "math", title: "МАТЕМАТИКА", subtitle: "// MATH BATTLE", startMoney: 1500, icon: "📐",
    buildingLevel1: { name: "Формула", emoji: "📐" }, buildingLevel2: { name: "Теорема", emoji: "🧮" },
    board: [
      { name: "🎯 СТАРТ", type: "corner", color: "#2d3238" },
      { name: "ЧИСЛА", type: "company", price: 60, rent: 4, color: "#8b4513", group: "Коричневый", difficulty: 1 },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "СЧЁТ", type: "company", price: 60, rent: 6, color: "#8b4513", group: "Коричневый", difficulty: 1 },
      { name: "🧾 НАЛОГ", type: "tax", color: "#2d3238" },
      { name: "ДРОБИ", type: "company", price: 100, rent: 10, color: "#87ceeb", group: "Голубой", difficulty: 1 },
      { name: "📏 ЛИНЕЙКА", type: "ruler", color: "#ff8c00" },
      { name: "ПРОЦЕНТЫ", type: "company", price: 100, rent: 10, color: "#87ceeb", group: "Голубой", difficulty: 2 },
      { name: "УРАВНЕНИЯ", type: "company", price: 120, rent: 12, color: "#87ceeb", group: "Голубой", difficulty: 2 },
      { name: "❌ ОШИБКА", type: "math_error", color: "#ff8c00" },
      { name: "ГЕОМЕТРИЯ", type: "company", price: 140, rent: 14, color: "#ff69b4", group: "Розовый", difficulty: 2 },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "ТРЕУГОЛЬНИКИ", type: "company", price: 140, rent: 14, color: "#ff69b4", group: "Розовый", difficulty: 2 },
      { name: "ОКРУЖНОСТИ", type: "company", price: 160, rent: 16, color: "#ff69b4", group: "Розовый", difficulty: 2 },
      { name: "📐 ЦИРКУЛЬ", type: "compass", color: "#2d3238" },
      { name: "ФУНКЦИИ", type: "company", price: 180, rent: 18, color: "#ffa500", group: "Оранжевый", difficulty: 2 },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "ГРАФИКИ", type: "company", price: 180, rent: 18, color: "#ffa500", group: "Оранжевый", difficulty: 2 },
      { name: "💥 ОШИБКА", type: "calc_error", color: "#ff8c00" },
      { name: "ЛОГАРИФМЫ", type: "company", price: 200, rent: 20, color: "#ff0000", group: "Красный", difficulty: 2 },
      { name: "🏆 ОЛИМПИАДА", type: "olympiad", color: "#2d3238" },
      { name: "ПРОИЗВОДНЫЕ", type: "company", price: 200, rent: 20, color: "#ff0000", group: "Красный", difficulty: 2 },
      { name: "ИНТЕГРАЛЫ", type: "company", price: 220, rent: 22, color: "#ff0000", group: "Красный", difficulty: 3 },
      { name: "🧮 СЧЁТЫ", type: "abacus", color: "#ff8c00" },
      { name: "МАТРИЦЫ", type: "company", price: 240, rent: 24, color: "#ffd700", group: "Жёлтый", difficulty: 3 },
      { name: "ВЕКТОРЫ", type: "company", price: 260, rent: 26, color: "#ffd700", group: "Жёлтый", difficulty: 3 },
      { name: "ТЕОРИЯ ЧИСЕЛ", type: "company", price: 280, rent: 28, color: "#ffd700", group: "Жёлтый", difficulty: 3 },
      { name: "ТОПОЛОГИЯ", type: "company", price: 300, rent: 30, color: "#228b22", group: "Зелёный", difficulty: 3 },
      { name: "ВЕРОЯТНОСТЬ", type: "company", price: 320, rent: 32, color: "#228b22", group: "Зелёный", difficulty: 3 },
      { name: "ТЕОРЕМА ФЕРМА", type: "company", price: 350, rent: 35, color: "#1e3a8a", group: "Тёмно-синий", difficulty: 3 },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🏁 ФИНИШ", type: "corner", color: "#2d3238" }
    ],
    questions: {
      1: [
        { q: "7 × 8?", opts: ["A) 54", "B) 56", "C) 48", "D) 64"], ans: "B" },
        { q: "Угол прямой?", opts: ["A) 45", "B) 90", "C) 180", "D) 360"], ans: "B" },
        { q: "144 ÷ 12?", opts: ["A) 10", "B) 11", "C) 12", "D) 14"], ans: "C" },
        { q: "π примерно?", opts: ["A) 2.14", "B) 3.14", "C) 4.14", "D) 1.14"], ans: "B" },
        { q: "Сторон у треугольника?", opts: ["A) 2", "B) 3", "C) 4", "D) 5"], ans: "B" },
        { q: "2³?", opts: ["A) 6", "B) 8", "C) 9", "D) 4"], ans: "B" },
        { q: "Что такое периметр?", opts: ["A) Сумма сторон", "B) Площадь", "C) Объём", "D) Угол"], ans: "A" },
        { q: "15% от 200?", opts: ["A) 20", "B) 30", "C) 25", "D) 40"], ans: "B" },
        { q: "Минут в часе?", opts: ["A) 50", "B) 60", "C) 70", "D) 100"], ans: "B" },
        { q: "Чётное число?", opts: ["A) 3", "B) 5", "C) 8", "D) 7"], ans: "C" },
        { q: "0,5 + 0,5?", opts: ["A) 0,10", "B) 1", "C) 0,5", "D) 1,5"], ans: "B" },
        { q: "Нулей в миллионе?", opts: ["A) 5", "B) 6", "C) 7", "D) 4"], ans: "B" }
      ],
      2: [
        { q: "Сумма углов треугольника?", opts: ["A) 90", "B) 180", "C) 270", "D) 360"], ans: "B" },
        { q: "2⁵?", opts: ["A) 16", "B) 24", "C) 32", "D) 64"], ans: "C" },
        { q: "Теорема Пифагора?", opts: ["A) a²+b²=c²", "B) a+b=c", "C) a·b=c", "D) a÷b=c"], ans: "A" },
        { q: "Что такое функция?", opts: ["A) Правило", "B) Число", "C) Угол", "D) Точка"], ans: "A" },
        { q: "sin(30°)?", opts: ["A) 0,5", "B) 1", "C) 0", "D) √3/2"], ans: "A" },
        { q: "log₂(8)?", opts: ["A) 2", "B) 3", "C) 4", "D) 8"], ans: "B" },
        { q: "Производная?", opts: ["A) Скорость изменения", "B) Площадь", "C) Пересечение", "D) Угол"], ans: "A" },
        { q: "Площадь круга?", opts: ["A) πr²", "B) 2πr", "C) πd", "D) r²"], ans: "A" },
        { q: "5!?", opts: ["A) 25", "B) 100", "C) 120", "D) 60"], ans: "C" },
        { q: "Гипотенуза?", opts: ["A) √(a²+b²)", "B) a+b", "C) a·b", "D) 2a"], ans: "A" },
        { q: "Интеграл?", opts: ["A) Площадь", "B) Скорость", "C) Угол", "D) Точка"], ans: "A" },
        { q: "Сумма 1..10?", opts: ["A) 45", "B) 55", "C) 50", "D) 100"], ans: "B" },
        { q: "Корень x²=9?", opts: ["A) 3", "B) 9", "C) 81", "D) 1"], ans: "A" },
        { q: "Что такое медиана?", opts: ["A) Среднее значение", "B) Максимум", "C) Минимум", "D) Мода"], ans: "A" },
        { q: "Периметр квадрата со стороной 4?", opts: ["A) 8", "B) 12", "C) 16", "D) 4"], ans: "C" },
        { q: "sin²x + cos²x?", opts: ["A) 0", "B) 1", "C) 2", "D) -1"], ans: "B" },
        { q: "Что такое мода?", opts: ["A) Самое частое значение", "B) Среднее", "C) Медиана", "D) Размах"], ans: "A" },
        { q: "Площадь квадрата со стороной 5?", opts: ["A) 10", "B) 20", "C) 25", "D) 5"], ans: "C" }
      ],
      3: [
        { q: "Что такое матрица?", opts: ["A) Таблица чисел", "B) Число", "C) Функция", "D) Фигура"], ans: "A" },
        { q: "Символ ∫?", opts: ["A) Интеграл", "B) Сумма", "C) Предел", "D) Производная"], ans: "A" },
        { q: "Корней при D>0?", opts: ["A) 0", "B) 1", "C) 2", "D) 3"], ans: "C" },
        { q: "Предел функции?", opts: ["A) Значение, к которому стремится", "B) Максимум", "C) Минимум", "D) Разрыв"], ans: "A" },
        { q: "i²?", opts: ["A) 1", "B) -1", "C) 0", "D) i"], ans: "B" },
        { q: "Вероятность?", opts: ["A) Отношение благоприятных", "B) Сумма", "C) Произведение", "D) Разность"], ans: "A" },
        { q: "Что такое вектор?", opts: ["A) Величина с направлением", "B) Функция", "C) Число", "D) Матрица"], ans: "A" },
        { q: "Символ ∑?", opts: ["A) Сумма", "B) Интеграл", "C) Предел", "D) Производная"], ans: "A" }
      ]
    },
    chance: [["❌ Ошибка: −$150", -150], ["🏆 Олимпиада: +$300", 300], ["💡 Открытие: +$100", 100], ["🧮 Сбой: −$200", -200], ["📐 Грант: +$250", 250], ["📉 Провал: −$180", -180], ["🎓 Стипендия: +$200", 200], ["📉 Рейтинг: −$120", -120]],
    treasury: [["💰 Грант: +$80", 80], ["🧾 Налог: −$100", -100], ["🎁 Премия: +$60", 60], ["🛠 Проверка: −$90", -90], ["📈 Рейтинг: +$70", 70], ["🔧 Оборудование: −$110", -110]]
  },
  history: {
    id: "history", title: "ИСТОРИЯ", subtitle: "// HISTORY BATTLE", startMoney: 1500, icon: "🏛",
    buildingLevel1: { name: "Крепость", emoji: "🏰" }, buildingLevel2: { name: "Империя", emoji: "👑" },
    board: [
      { name: "⏳ СТАРТ", type: "corner", color: "#2d3238" },
      { name: "ДРЕВНИЙ ЕГИПЕТ", type: "company", price: 60, rent: 4, color: "#8b4513", group: "Коричневый", difficulty: 1 },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "ДРЕВНЯЯ ГРЕЦИЯ", type: "company", price: 60, rent: 6, color: "#8b4513", group: "Коричневый", difficulty: 1 },
      { name: "🧾 НАЛОГ", type: "tax", color: "#2d3238" },
      { name: "ДРЕВНИЙ РИМ", type: "company", price: 100, rent: 10, color: "#87ceeb", group: "Голубой", difficulty: 1 },
      { name: "⚔️ ВОЙНА", type: "war", color: "#ff8c00" },
      { name: "ВИЗАНТИЯ", type: "company", price: 100, rent: 10, color: "#87ceeb", group: "Голубой", difficulty: 2 },
      { name: "КИЕВСКАЯ РУСЬ", type: "company", price: 120, rent: 12, color: "#87ceeb", group: "Голубой", difficulty: 2 },
      { name: "🏴 РЕВОЛЮЦИЯ", type: "revolution", color: "#ff8c00" },
      { name: "МОНГОЛЬСКАЯ ИМПЕРИЯ", type: "company", price: 140, rent: 14, color: "#ff69b4", group: "Розовый", difficulty: 2 },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "СРЕДНЕВЕКОВЬЕ", type: "company", price: 140, rent: 14, color: "#ff69b4", group: "Розовый", difficulty: 2 },
      { name: "ВОЗРОЖДЕНИЕ", type: "company", price: 160, rent: 16, color: "#ff69b4", group: "Розовый", difficulty: 2 },
      { name: "🏛 АРХИВ", type: "archive", color: "#2d3238" },
      { name: "ИМПЕРИЯ ЦИН", type: "company", price: 180, rent: 18, color: "#ffa500", group: "Оранжевый", difficulty: 2 },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "ОСМАНСКАЯ ИМПЕРИЯ", type: "company", price: 180, rent: 18, color: "#ffa500", group: "Оранжевый", difficulty: 2 },
      { name: "🌋 КАТАКЛИЗМ", type: "cataclysm", color: "#ff8c00" },
      { name: "РОССИЙСКАЯ ИМПЕРИЯ", type: "company", price: 200, rent: 20, color: "#ff0000", group: "Красный", difficulty: 2 },
      { name: "🏆 ОТКРЫТИЕ", type: "discovery", color: "#2d3238" },
      { name: "БРИТАНСКАЯ ИМПЕРИЯ", type: "company", price: 200, rent: 20, color: "#ff0000", group: "Красный", difficulty: 2 },
      { name: "ФРАНЦУЗСКАЯ РЕВОЛЮЦИЯ", type: "company", price: 220, rent: 22, color: "#ff0000", group: "Красный", difficulty: 3 },
      { name: "📜 МАНИФЕСТ", type: "manifest", color: "#ff8c00" },
      { name: "ПЕРВАЯ МИРОВАЯ", type: "company", price: 240, rent: 24, color: "#ffd700", group: "Жёлтый", difficulty: 3 },
      { name: "ВТОРАЯ МИРОВАЯ", type: "company", price: 260, rent: 26, color: "#ffd700", group: "Жёлтый", difficulty: 3 },
      { name: "ХОЛОДНАЯ ВОЙНА", type: "company", price: 280, rent: 28, color: "#ffd700", group: "Жёлтый", difficulty: 3 },
      { name: "КОСМИЧЕСКАЯ ЭРА", type: "company", price: 300, rent: 30, color: "#228b22", group: "Зелёный", difficulty: 3 },
      { name: "ЦИФРОВАЯ ЭРА", type: "company", price: 320, rent: 32, color: "#228b22", group: "Зелёный", difficulty: 3 },
      { name: "БУДУЩЕЕ", type: "company", price: 350, rent: 35, color: "#1e3a8a", group: "Тёмно-синий", difficulty: 3 },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🏁 ФИНИШ", type: "corner", color: "#2d3238" }
    ],
    questions: {
      1: [
        { q: "Год начала Второй мировой?", opts: ["A) 1914", "B) 1939", "C) 1945", "D) 1918"], ans: "B" },
        { q: "Первый президент США?", opts: ["A) Линкольн", "B) Вашингтон", "C) Джефферсон", "D) Рузвельт"], ans: "B" },
        { q: "Год полёта в космос?", opts: ["A) 1957", "B) 1961", "C) 1969", "D) 1975"], ans: "B" },
        { q: "Кто построил пирамиды?", opts: ["A) Римляне", "B) Египтяне", "C) Греки", "D) Персы"], ans: "B" },
        { q: "Столица Древнего Рима?", opts: ["A) Афины", "B) Рим", "C) Константинополь", "D) Александрия"], ans: "B" },
        { q: "Кто открыл Америку?", opts: ["A) Магеллан", "B) Колумб", "C) Васко да Гама", "D) Кук"], ans: "B" },
        { q: "Год распада СССР?", opts: ["A) 1985", "B) 1991", "C) 1999", "D) 2000"], ans: "B" },
        { q: "Первый на Луне?", opts: ["A) Гагарин", "B) Армстронг", "C) Олдрин", "D) Терешкова"], ans: "B" },
        { q: "Что такое Средневековье?", opts: ["A) V–XV вв.", "B) Древний мир", "C) Новое время", "D) Современность"], ans: "A" },
        { q: "Кто написал «Войну и мир»?", opts: ["A) Достоевский", "B) Толстой", "C) Пушкин", "D) Тургенев"], ans: "B" },
        { q: "Год начала Первой мировой?", opts: ["A) 1914", "B) 1917", "C) 1939", "D) 1905"], ans: "A" },
        { q: "Что такое демократия?", opts: ["A) Власть народа", "B) Власть царя", "C) Военный режим", "D) Анархия"], ans: "A" }
      ],
      2: [
        { q: "Падение Западной Римской империи?", opts: ["A) 395", "B) 476", "C) 800", "D) 1000"], ans: "B" },
        { q: "Кто крестил Русь?", opts: ["A) Иван Грозный", "B) Владимир Святой", "C) Пётр I", "D) Ярослав Мудрый"], ans: "B" },
        { q: "Что такое Реформация?", opts: ["A) Реформа церкви", "B) Война", "C) Открытие", "D) Революция"], ans: "A" },
        { q: "Первый император России?", opts: ["A) Иван IV", "B) Пётр I", "C) Николай II", "D) Александр I"], ans: "B" },
        { q: "Год Французской революции?", opts: ["A) 1789", "B) 1804", "C) 1812", "D) 1750"], ans: "A" },
        { q: "Кто такой Чингисхан?", opts: ["A) Основатель Монгольской империи", "B) Китайский император", "C) Римский полководец", "D) Арабский халиф"], ans: "A" },
        { q: "Что такое Возрождение?", opts: ["A) Культурный расцвет", "B) Война", "C) Религия", "D) Династия"], ans: "A" },
        { q: "Битва на Куликовом поле?", opts: ["A) 1240", "B) 1380", "C) 1480", "D) 1380"], ans: "B" },
        { q: "Морской путь в Индию?", opts: ["A) Колумб", "B) Васко да Гама", "C) Магеллан", "D) Кук"], ans: "B" },
        { q: "Кто такой Юлий Цезарь?", opts: ["A) Римский полководец", "B) Греческий философ", "C) Египетский фараон", "D) Персидский царь"], ans: "A" },
        { q: "Год открытия Америки?", opts: ["A) 1453", "B) 1492", "C) 1519", "D) 1600"], ans: "B" },
        { q: "Столица Византии?", opts: ["A) Рим", "B) Константинополь", "C) Афины", "D) Александрия"], ans: "B" },
        { q: "Кто был первым царём Руси?", opts: ["A) Иван IV", "B) Пётр I", "C) Владимир", "D) Ярослав"], ans: "A" },
        { q: "Когда была Столетняя война?", opts: ["A) 1337–1453", "B) 1212–1314", "C) 1453–1553", "D) 1000–1100"], ans: "A" },
        { q: "Где была битва при Ватерлоо?", opts: ["A) Бельгия", "B) Франция", "C) Англия", "D) Германия"], ans: "A" },
        { q: "Кто такой Наполеон?", opts: ["A) Французский император", "B) Римский", "C) Британский", "D) Прусский"], ans: "A" },
        { q: "Когда пала Берлинская стена?", opts: ["A) 1985", "B) 1989", "C) 1991", "D) 2000"], ans: "B" },
        { q: "Кто такой Александр Македонский?", opts: ["A) Царь Македонии", "B) Римский император", "C) Персидский шах", "D) Египетский фараон"], ans: "A" }
      ],
      3: [
        { q: "Что такое Вестфальский мир?", opts: ["A) Договор 1648", "B) Мир после Наполеона", "C) После Первой мировой", "D) Соглашение ООН"], ans: "A" },
        { q: "Последний император России?", opts: ["A) Александр III", "B) Николай II", "C) Пётр III", "D) Павел I"], ans: "B" },
        { q: "Что такое индустриализация?", opts: ["A) Переход к машинному производству", "B) Развитие сельского хозяйства", "C) Рост населения", "D) Религиозное движение"], ans: "A" },
        { q: "Год Октябрьской революции?", opts: ["A) 1905", "B) 1917", "C) 1921", "D) 1939"], ans: "B" },
        { q: "Что такое Ренессанс?", opts: ["A) Возрождение античности", "B) Религиозная война", "C) Феодализм", "D) Промышленный переворот"], ans: "A" },
        { q: "Что такое феодализм?", opts: ["A) Землевладение и вассалитет", "B) Рабовладение", "C) Капитализм", "D) Социализм"], ans: "A" },
        { q: "Что такое Холодная война?", opts: ["A) Противостояние СССР и США", "B) Война в Арктике", "C) Конфликт в Африке", "D) Гражданская война"], ans: "A" },
        { q: "Что такое Просвещение?", opts: ["A) Эпоха разума", "B) Религиозное движение", "C) Военная кампания", "D) Торговый союз"], ans: "A" }
      ]
    },
    chance: [["⚔️ Война: −$150", -150], ["🏆 Победа: +$300", 300], ["💡 Открытие: +$100", 100], ["🌋 Катаклизм: −$200", -200], ["🏛 Сокровища: +$250", 250], ["🏴 Восстание: −$180", -180], ["📜 Союз: +$200", 200], ["📉 Потери: −$120", -120]],
    treasury: [["💰 Дань: +$80", 80], ["🧾 Налог: −$100", -100], ["🎁 Дар: +$60", 60], ["🛠 Ремонт: −$90", -90], ["📈 Расширение: +$70", 70], ["🔧 Снаряжение: −$110", -110]]
  },
  russian: {
    id: "russian", title: "РУССКИЙ ЯЗЫК", subtitle: "// RUSSIAN LANGUAGE", startMoney: 1500, icon: "🇷🇺",
    buildingLevel1: { name: "Правило", emoji: "📝" }, buildingLevel2: { name: "Словарь", emoji: "📖" },
    board: [
      { name: "📖 СТАРТ", type: "corner", color: "#2d3238" },
      { name: "ЧАСТИ РЕЧИ", type: "company", price: 60, rent: 4, color: "#8b4513", group: "Коричневый", difficulty: 1 },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "ПАДЕЖИ", type: "company", price: 60, rent: 6, color: "#8b4513", group: "Коричневый", difficulty: 1 },
      { name: "🧾 НАЛОГ", type: "tax", color: "#2d3238" },
      { name: "ОРФОГРАММЫ", type: "company", price: 100, rent: 10, color: "#87ceeb", group: "Голубой", difficulty: 1 },
      { name: "✏️ РУЧКА", type: "pen", color: "#ff8c00" },
      { name: "ПРИСТАВКИ", type: "company", price: 100, rent: 10, color: "#87ceeb", group: "Голубой", difficulty: 2 },
      { name: "СУФФИКСЫ", type: "company", price: 120, rent: 12, color: "#87ceeb", group: "Голубой", difficulty: 2 },
      { name: "❌ ОШИБКА", type: "error", color: "#ff8c00" },
      { name: "СИНТАКСИС", type: "company", price: 140, rent: 14, color: "#ff69b4", group: "Розовый", difficulty: 2 },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "ПУНКТУАЦИЯ", type: "company", price: 140, rent: 14, color: "#ff69b4", group: "Розовый", difficulty: 2 },
      { name: "ЛЕКСИКА", type: "company", price: 160, rent: 16, color: "#ff69b4", group: "Розовый", difficulty: 2 },
      { name: "📚 СЛОВАРЬ", type: "dictionary", color: "#2d3238" },
      { name: "ФРАЗЕОЛОГИЯ", type: "company", price: 180, rent: 18, color: "#ffa500", group: "Оранжевый", difficulty: 2 },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "СТИЛИСТИКА", type: "company", price: 180, rent: 18, color: "#ffa500", group: "Оранжевый", difficulty: 2 },
      { name: "💥 ОШИБКА В ТЕКСТЕ", type: "text_error", color: "#ff8c00" },
      { name: "МОРФОЛОГИЯ", type: "company", price: 200, rent: 20, color: "#ff0000", group: "Красный", difficulty: 2 },
      { name: "🏆 ОЛИМПИАДА", type: "olympiad", color: "#2d3238" },
      { name: "ФОНЕТИКА", type: "company", price: 200, rent: 20, color: "#ff0000", group: "Красный", difficulty: 2 },
      { name: "СЛОВООБРАЗОВАНИЕ", type: "company", price: 220, rent: 22, color: "#ff0000", group: "Красный", difficulty: 3 },
      { name: "📜 ЛЕТОПИСЬ", type: "chronicle", color: "#ff8c00" },
      { name: "ДИАЛЕКТОЛОГИЯ", type: "company", price: 240, rent: 24, color: "#ffd700", group: "Жёлтый", difficulty: 3 },
      { name: "ЭТИМОЛОГИЯ", type: "company", price: 260, rent: 26, color: "#ffd700", group: "Жёлтый", difficulty: 3 },
      { name: "СЕМИОТИКА", type: "company", price: 280, rent: 28, color: "#ffd700", group: "Жёлтый", difficulty: 3 },
      { name: "ЯЗЫКОЗНАНИЕ", type: "company", price: 300, rent: 30, color: "#228b22", group: "Зелёный", difficulty: 3 },
      { name: "РИТОРИКА", type: "company", price: 320, rent: 32, color: "#228b22", group: "Зелёный", difficulty: 3 },
      { name: "ЛИНГВИСТИКА", type: "company", price: 350, rent: 35, color: "#1e3a8a", group: "Тёмно-синий", difficulty: 3 },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🏁 ФИНИШ", type: "corner", color: "#2d3238" }
    ],
    questions: {
      1: [
        { q: "Сколько падежей в русском?", opts: ["A) 5", "B) 6", "C) 7", "D) 4"], ans: "B" },
        { q: "Часть речи — действие?", opts: ["A) Существительное", "B) Глагол", "C) Прилагательное", "D) Наречие"], ans: "B" },
        { q: "Букв в алфавите?", opts: ["A) 30", "B) 31", "C) 33", "D) 35"], ans: "C" },
        { q: "«Жи-ши» пиши с?", opts: ["A) ы", "B) и", "C) е", "D) я"], ans: "B" },
        { q: "Что такое корень?", opts: ["A) Главная часть", "B) Приставка", "C) Суффикс", "D) Окончание"], ans: "A" },
        { q: "Существительное?", opts: ["A) Бежать", "B) Красивый", "C) Стол", "D) Быстро"], ans: "C" },
        { q: "Что в конце вопроса?", opts: ["A) Точка", "B) Запятая", "C) Вопросительный знак", "D) Тире"], ans: "C" },
        { q: "Гласных звуков?", opts: ["A) 6", "B) 8", "C) 10", "D) 12"], ans: "A" },
        { q: "«Ча-ща» пиши с?", opts: ["A) я", "B) а", "C) у", "D) и"], ans: "B" },
        { q: "Что такое синоним?", opts: ["A) Противоположное", "B) Близкое", "C) Однокоренное", "D) Заимствованное"], ans: "B" },
        { q: "Что такое антоним?", opts: ["A) Близкое", "B) Противоположное", "C) Однокоренное", "D) Устаревшее"], ans: "B" },
        { q: "Окончание у «стол»?", opts: ["A) -ол", "B) -л", "C) Нулевое", "D) -стол"], ans: "C" },
        { q: "Что такое приставка?", opts: ["A) Перед корнем", "B) После корня", "C) Главная", "D) Окончание"], ans: "A" },
        { q: "«Чк-чн» пиши?", opts: ["A) С мягким знаком", "B) Без мягкого", "C) С твёрдым", "D) С дефисом"], ans: "B" }
      ],
      2: [
        { q: "Падеж «кому?»", opts: ["A) Именительный", "B) Родительный", "C) Дательный", "D) Винительный"], ans: "C" },
        { q: "Что такое деепричастие?", opts: ["A) Форма глагола", "B) Часть речи", "C) Форма прилагательного", "D) Наречие"], ans: "A" },
        { q: "«Не» с глаголами?", opts: ["A) Слитно", "B) Раздельно", "C) Через дефис", "D) По-разному"], ans: "B" },
        { q: "Что такое причастие?", opts: ["A) Форма глагола", "B) Часть речи", "C) Форма существительного", "D) Наречие"], ans: "A" },
        { q: "Падеж «книгой»?", opts: ["A) Именительный", "B) Родительный", "C) Творительный", "D) Предложный"], ans: "C" },
        { q: "Сложное предложение?", opts: ["A) С двумя основами", "B) С однородными", "C) С обращением", "D) С вводным"], ans: "A" },
        { q: "«Пол-» с существительными?", opts: ["A) Всегда слитно", "B) Всегда раздельно", "C) По правилу", "D) Через дефис"], ans: "C" },
        { q: "Что такое обращение?", opts: ["A) Часть речи", "B) Слово-адресат", "C) Сказуемое", "D) Подлежащее"], ans: "B" },
        { q: "Падеж «о книге»?", opts: ["A) Именительный", "B) Родительный", "C) Творительный", "D) Предложный"], ans: "D" },
        { q: "Однородные члены?", opts: ["A) С общим признаком", "B) Главные", "C) Второстепенные", "D) Обращения"], ans: "A" },
        { q: "«Ъ» после приставок?", opts: ["A) Перед е, ё, ю, я", "B) Перед а, о, у", "C) Всегда", "D) Никогда"], ans: "A" },
        { q: "Что такое наречие?", opts: ["A) Неизменяемая часть речи", "B) Форма глагола", "C) Часть существительного", "D) Окончание"], ans: "A" },
        { q: "Падеж «домом»?", opts: ["A) Именительный", "B) Родительный", "C) Творительный", "D) Предложный"], ans: "C" },
        { q: "Что такое местоимение?", opts: ["A) Заменяет существительное", "B) Глагол", "C) Прилагательное", "D) Наречие"], ans: "A" },
        { q: "«Ться» в глаголах?", opts: ["A) С мягким знаком", "B) Без мягкого", "C) По вопросу", "D) Через дефис"], ans: "C" },
        { q: "Что такое числительное?", opts: ["A) Обозначает число", "B) Глагол", "C) Прилагательное", "D) Наречие"], ans: "A" },
        { q: "Падеж «о маме»?", opts: ["A) Именительный", "B) Родительный", "C) Творительный", "D) Предложный"], ans: "D" },
        { q: "Что такое союз?", opts: ["A) Служебная часть", "B) Самостоятельная", "C) Форма глагола", "D) Окончание"], ans: "A" }
      ],
      3: [
        { q: "Что такое историзм?", opts: ["A) Устаревшее слово", "B) Синоним", "C) Антоним", "D) Неологизм"], ans: "A" },
        { q: "Что такое архаизм?", opts: ["A) Устаревшее слово", "B) Историзм", "C) Неологизм", "D) Диалектизм"], ans: "A" },
        { q: "Что такое неологизм?", opts: ["A) Новое слово", "B) Устаревшее", "C) Заимствованное", "D) Диалектизм"], ans: "A" },
        { q: "Что такое семантика?", opts: ["A) О значении", "B) О звуках", "C) О частях речи", "D) О синтаксисе"], ans: "A" },
        { q: "Что такое морфема?", opts: ["A) Минимальная значимая единица", "B) Звук", "C) Слог", "D) Предложение"], ans: "A" },
        { q: "Что такое фонема?", opts: ["A) Звуковая единица", "B) Буква", "C) Слог", "D) Слово"], ans: "A" },
        { q: "Что такое коннотация?", opts: ["A) Дополнительное значение", "B) Основное", "C) Синоним", "D) Антоним"], ans: "A" },
        { q: "Что такое синтагма?", opts: ["A) Смысловое единство", "B) Часть речи", "C) Падеж", "D) Окончание"], ans: "A" }
      ]
    },
    chance: [["📝 Ошибка: −$150", -150], ["🏆 Победа: +$300", 300], ["📖 Словарь: +$100", 100], ["❌ Ошибка: −$200", -200], ["🏅 Грамота: +$250", 250], ["📉 Потеря: −$180", -180], ["💡 Правило: +$200", 200], ["📉 Провал: −$120", -120]],
    treasury: [["💰 Премия: +$80", 80], ["🧾 Штраф: −$100", -100], ["🎁 Подарок: +$60", 60], ["🛠 Ремонт: −$90", -90], ["📈 Успех: +$70", 70], ["🔧 Учебники: −$110", -110]]
  },
  literature: {
    id: "literature", title: "ЛИТЕРАТУРА", subtitle: "// LITERATURE", startMoney: 1500, icon: "📚",
    buildingLevel1: { name: "Глава", emoji: "📖" }, buildingLevel2: { name: "Роман", emoji: "📚" },
    board: [
      { name: "📚 СТАРТ", type: "corner", color: "#2d3238" },
      { name: "ПУШКИН", type: "company", price: 60, rent: 4, color: "#8b4513", group: "Коричневый", difficulty: 1 },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "ЛЕРМОНТОВ", type: "company", price: 60, rent: 6, color: "#8b4513", group: "Коричневый", difficulty: 1 },
      { name: "🧾 НАЛОГ", type: "tax", color: "#2d3238" },
      { name: "ГОГОЛЬ", type: "company", price: 100, rent: 10, color: "#87ceeb", group: "Голубой", difficulty: 1 },
      { name: "📜 СВИТОК", type: "scroll", color: "#ff8c00" },
      { name: "ТУРГЕНЕВ", type: "company", price: 100, rent: 10, color: "#87ceeb", group: "Голубой", difficulty: 2 },
      { name: "ГОНЧАРОВ", type: "company", price: 120, rent: 12, color: "#87ceeb", group: "Голубой", difficulty: 2 },
      { name: "❌ ОШИБКА", type: "error", color: "#ff8c00" },
      { name: "ДОСТОЕВСКИЙ", type: "company", price: 140, rent: 14, color: "#ff69b4", group: "Розовый", difficulty: 2 },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "ТОЛСТОЙ", type: "company", price: 140, rent: 14, color: "#ff69b4", group: "Розовый", difficulty: 2 },
      { name: "ЧЕХОВ", type: "company", price: 160, rent: 16, color: "#ff69b4", group: "Розовый", difficulty: 2 },
      { name: "🖋 ПЕРО", type: "quill", color: "#2d3238" },
      { name: "БУНИН", type: "company", price: 180, rent: 18, color: "#ffa500", group: "Оранжевый", difficulty: 2 },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "БЛОК", type: "company", price: 180, rent: 18, color: "#ffa500", group: "Оранжевый", difficulty: 2 },
      { name: "💥 ОШИБКА", type: "text_error", color: "#ff8c00" },
      { name: "ЕСЕНИН", type: "company", price: 200, rent: 20, color: "#ff0000", group: "Красный", difficulty: 2 },
      { name: "🏆 ПРЕМИЯ", type: "award", color: "#2d3238" },
      { name: "МАЯКОВСКИЙ", type: "company", price: 200, rent: 20, color: "#ff0000", group: "Красный", difficulty: 2 },
      { name: "АХМАТОВА", type: "company", price: 220, rent: 22, color: "#ff0000", group: "Красный", difficulty: 3 },
      { name: "📖 АРХИВ", type: "archive", color: "#ff8c00" },
      { name: "БУЛГАКОВ", type: "company", price: 240, rent: 24, color: "#ffd700", group: "Жёлтый", difficulty: 3 },
      { name: "НАБОКОВ", type: "company", price: 260, rent: 26, color: "#ffd700", group: "Жёлтый", difficulty: 3 },
      { name: "СОЛЖЕНИЦЫН", type: "company", price: 280, rent: 28, color: "#ffd700", group: "Жёлтый", difficulty: 3 },
      { name: "ШОЛОХОВ", type: "company", price: 300, rent: 30, color: "#228b22", group: "Зелёный", difficulty: 3 },
      { name: "ПАСТЕРНАК", type: "company", price: 320, rent: 32, color: "#228b22", group: "Зелёный", difficulty: 3 },
      { name: "КЛАССИКА", type: "company", price: 350, rent: 35, color: "#1e3a8a", group: "Тёмно-синий", difficulty: 3 },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🏁 ФИНИШ", type: "corner", color: "#2d3238" }
    ],
    questions: {
      1: [
        { q: "Кто написал «Евгения Онегина»?", opts: ["A) Лермонтов", "B) Пушкин", "C) Гоголь", "D) Толстой"], ans: "B" },
        { q: "Кто написал «Мцыри»?", opts: ["A) Пушкин", "B) Лермонтов", "C) Некрасов", "D) Блок"], ans: "B" },
        { q: "Кто написал «Мёртвые души»?", opts: ["A) Гоголь", "B) Толстой", "C) Достоевский", "D) Чехов"], ans: "A" },
        { q: "Кто написал «Войну и мир»?", opts: ["A) Достоевский", "B) Толстой", "C) Тургенев", "D) Гончаров"], ans: "B" },
        { q: "Кто написал «Преступление и наказание»?", opts: ["A) Толстой", "B) Достоевский", "C) Тургенев", "D) Гончаров"], ans: "B" },
        { q: "Кто написал «Отцы и дети»?", opts: ["A) Тургенев", "B) Толстой", "C) Гончаров", "D) Чехов"], ans: "A" },
        { q: "Кто написал «Вишнёвый сад»?", opts: ["A) Гоголь", "B) Чехов", "C) Островский", "D) Горький"], ans: "B" },
        { q: "Кто написал «Обломов»?", opts: ["A) Гончаров", "B) Тургенев", "C) Толстой", "D) Достоевский"], ans: "A" },
        { q: "Кто написал «Мастера и Маргариту»?", opts: ["A) Булгаков", "B) Набоков", "C) Пастернак", "D) Шолохов"], ans: "A" },
        { q: "Кто написал «Тихий Дон»?", opts: ["A) Шолохов", "B) Булгаков", "C) Пастернак", "D) Набоков"], ans: "A" },
        { q: "Кто написал «Доктора Живаго»?", opts: ["A) Пастернак", "B) Шолохов", "C) Булгаков", "D) Набоков"], ans: "A" },
        { q: "Кто написал «Лолиту»?", opts: ["A) Набоков", "B) Булгаков", "C) Пастернак", "D) Шолохов"], ans: "A" }
      ],
      2: [
        { q: "Кто автор «Героя нашего времени»?", opts: ["A) Пушкин", "B) Лермонтов", "C) Гоголь", "D) Толстой"], ans: "B" },
        { q: "Кто автор «Ревизора»?", opts: ["A) Гоголь", "B) Островский", "C) Чехов", "D) Горький"], ans: "A" },
        { q: "Кто автор «Анны Карениной»?", opts: ["A) Толстой", "B) Достоевский", "C) Тургенев", "D) Гончаров"], ans: "A" },
        { q: "Кто автор «Идиота»?", opts: ["A) Достоевский", "B) Толстой", "C) Тургенев", "D) Чехов"], ans: "A" },
        { q: "Кто автор «Дворянского гнезда»?", opts: ["A) Тургенев", "B) Гончаров", "C) Толстой", "D) Достоевский"], ans: "A" },
        { q: "Кто автор «Трёх сестёр»?", opts: ["A) Чехов", "B) Горький", "C) Островский", "D) Гоголь"], ans: "A" },
        { q: "Кто автор «На дне»?", opts: ["A) Горький", "B) Чехов", "C) Островский", "D) Булгаков"], ans: "A" },
        { q: "Кто автор «Собачьего сердца»?", opts: ["A) Булгаков", "B) Шолохов", "C) Пастернак", "D) Набоков"], ans: "A" },
        { q: "Кто автор «Судьбы человека»?", opts: ["A) Шолохов", "B) Булгаков", "C) Пастернак", "D) Набоков"], ans: "A" },
        { q: "Кто автор «Реквиема»?", opts: ["A) Ахматова", "B) Цветаева", "C) Пастернак", "D) Мандельштам"], ans: "A" },
        { q: "Кто автор «Облака в штанах»?", opts: ["A) Маяковский", "B) Есенин", "C) Блок", "D) Брюсов"], ans: "A" },
        { q: "Кто автор «Двенадцати»?", opts: ["A) Блок", "B) Есенин", "C) Маяковский", "D) Брюсов"], ans: "A" },
        { q: "Кто автор «Анны Снегиной»?", opts: ["A) Есенин", "B) Блок", "C) Маяковский", "D) Пастернак"], ans: "A" },
        { q: "Кто автор «Родины»?", opts: ["A) Лермонтов", "B) Некрасов", "C) Есенин", "D) Блок"], ans: "A" },
        { q: "Кто автор «Кому на Руси жить хорошо»?", opts: ["A) Некрасов", "B) Толстой", "C) Тургенев", "D) Гончаров"], ans: "A" },
        { q: "Кто автор «Грозы»?", opts: ["A) Островский", "B) Чехов", "C) Горький", "D) Гоголь"], ans: "A" },
        { q: "Кто автор «Бесприданницы»?", opts: ["A) Островский", "B) Чехов", "C) Горький", "D) Гоголь"], ans: "A" },
        { q: "Кто автор «Отцов и детей»?", opts: ["A) Тургенев", "B) Гончаров", "C) Толстой", "D) Достоевский"], ans: "A" }
      ],
      3: [
        { q: "Что такое акмеизм?", opts: ["A) Литературное течение", "B) Жанр", "C) Род", "D) Размер"], ans: "A" },
        { q: "Что такое футуризм?", opts: ["A) Течение авангарда", "B) Классицизм", "C) Реализм", "D) Романтизм"], ans: "A" },
        { q: "Что такое символизм?", opts: ["A) Течение XIX в.", "B) Реализм", "C) Классицизм", "D) Романтизм"], ans: "A" },
        { q: "Что такое ода?", opts: ["A) Торжественное стихотворение", "B) Рассказ", "C) Роман", "D) Поэма"], ans: "A" },
        { q: "Что такое элегия?", opts: ["A) Грустное стихотворение", "B) Ода", "C) Баллада", "D) Сонет"], ans: "A" },
        { q: "Что такое сонет?", opts: ["A) 14 строк", "B) Поэма", "C) Ода", "D) Баллада"], ans: "A" },
        { q: "Что такое баллада?", opts: ["A) Сюжетное стихотворение", "B) Ода", "C) Сонет", "D) Элегия"], ans: "A" },
        { q: "Что такое гротеск?", opts: ["A) Художественный приём", "B) Жанр", "C) Размер", "D) Рифма"], ans: "A" }
      ]
    },
    chance: [["📖 Книга: +$150", 150], ["🏆 Премия: +$300", 300], ["📝 Рассказ: +$100", 100], ["📉 Провал: −$200", -200], ["🏅 Признание: +$250", 250], ["🔥 Рукопись: −$180", -180], ["💡 Вдохновение: +$200", 200], ["📉 Критика: −$120", -120]],
    treasury: [["💰 Гонорар: +$80", 80], ["🧾 Налог: −$100", -100], ["🎁 Дар: +$60", 60], ["🛠 Ремонт: −$90", -90], ["📈 Тираж: +$70", 70], ["🔧 Бумага: −$110", -110]]
  },
  biology: {
    id: "biology", title: "БИОЛОГИЯ", subtitle: "// BIOLOGY", startMoney: 1500, icon: "🧬",
    buildingLevel1: { name: "Клетка", emoji: "🧫" }, buildingLevel2: { name: "Организм", emoji: "🧬" },
    board: [
      { name: "🌱 СТАРТ", type: "corner", color: "#2d3238" },
      { name: "КЛЕТКА", type: "company", price: 60, rent: 4, color: "#8b4513", group: "Коричневый", difficulty: 1 },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "ДНК", type: "company", price: 60, rent: 6, color: "#8b4513", group: "Коричневый", difficulty: 1 },
      { name: "🧾 НАЛОГ", type: "tax", color: "#2d3238" },
      { name: "РАСТЕНИЯ", type: "company", price: 100, rent: 10, color: "#87ceeb", group: "Голубой", difficulty: 1 },
      { name: "🔬 МИКРОСКОП", type: "microscope", color: "#ff8c00" },
      { name: "ЖИВОТНЫЕ", type: "company", price: 100, rent: 10, color: "#87ceeb", group: "Голубой", difficulty: 2 },
      { name: "ГРИБЫ", type: "company", price: 120, rent: 12, color: "#87ceeb", group: "Голубой", difficulty: 2 },
      { name: "❌ ОШИБКА", type: "error", color: "#ff8c00" },
      { name: "ГЕНЕТИКА", type: "company", price: 140, rent: 14, color: "#ff69b4", group: "Розовый", difficulty: 2 },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "ЭВОЛЮЦИЯ", type: "company", price: 140, rent: 14, color: "#ff69b4", group: "Розовый", difficulty: 2 },
      { name: "ЭКОЛОГИЯ", type: "company", price: 160, rent: 16, color: "#ff69b4", group: "Розовый", difficulty: 2 },
      { name: "🌿 ГЕРБАРИЙ", type: "herbarium", color: "#2d3238" },
      { name: "АНАТОМИЯ", type: "company", price: 180, rent: 18, color: "#ffa500", group: "Оранжевый", difficulty: 2 },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "ФИЗИОЛОГИЯ", type: "company", price: 180, rent: 18, color: "#ffa500", group: "Оранжевый", difficulty: 2 },
      { name: "💥 МУТАЦИЯ", type: "mutation", color: "#ff8c00" },
      { name: "БОТАНИКА", type: "company", price: 200, rent: 20, color: "#ff0000", group: "Красный", difficulty: 2 },
      { name: "🏆 ОЛИМПИАДА", type: "olympiad", color: "#2d3238" },
      { name: "ЗООЛОГИЯ", type: "company", price: 200, rent: 20, color: "#ff0000", group: "Красный", difficulty: 2 },
      { name: "МИКРОБИОЛОГИЯ", type: "company", price: 220, rent: 22, color: "#ff0000", group: "Красный", difficulty: 3 },
      { name: "🧫 ЧАШКА", type: "petri", color: "#ff8c00" },
      { name: "БИОХИМИЯ", type: "company", price: 240, rent: 24, color: "#ffd700", group: "Жёлтый", difficulty: 3 },
      { name: "МОЛЕКУЛЯРНАЯ БИОЛОГИЯ", type: "company", price: 260, rent: 26, color: "#ffd700", group: "Жёлтый", difficulty: 3 },
      { name: "БИОТЕХНОЛОГИЯ", type: "company", price: 280, rent: 28, color: "#ffd700", group: "Жёлтый", difficulty: 3 },
      { name: "НЕЙРОБИОЛОГИЯ", type: "company", price: 300, rent: 30, color: "#228b22", group: "Зелёный", difficulty: 3 },
      { name: "БИОИНФОРМАТИКА", type: "company", price: 320, rent: 32, color: "#228b22", group: "Зелёный", difficulty: 3 },
      { name: "БИОСФЕРА", type: "company", price: 350, rent: 35, color: "#1e3a8a", group: "Тёмно-синий", difficulty: 3 },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🏁 ФИНИШ", type: "corner", color: "#2d3238" }
    ],
    questions: {
      1: [
        { q: "Что такое клетка?", opts: ["A) Единица строения", "B) Орган", "C) Ткань", "D) Организм"], ans: "A" },
        { q: "Царство растений?", opts: ["A) Plantae", "B) Animalia", "C) Fungi", "D) Bacteria"], ans: "A" },
        { q: "Что такое фотосинтез?", opts: ["A) Образование органики", "B) Дыхание", "C) Размножение", "D) Рост"], ans: "A" },
        { q: "Что такое ДНК?", opts: ["A) Наследственность", "B) Белок", "C) Углевод", "D) Жир"], ans: "A" },
        { q: "Что такое хлорофилл?", opts: ["A) Пигмент", "B) Белок", "C) Углевод", "D) Жир"], ans: "A" },
        { q: "Что такое корень?", opts: ["A) Орган растения", "B) Побег", "C) Лист", "D) Цветок"], ans: "A" },
        { q: "Что такое цветок?", opts: ["A) Орган размножения", "B) Лист", "C) Корень", "D) Стебель"], ans: "A" },
        { q: "Что такое сердце?", opts: ["A) Орган", "B) Ткань", "C) Клетка", "D) Система"], ans: "A" },
        { q: "Что такое мозг?", opts: ["A) Орган", "B) Ткань", "C) Клетка", "D) Система"], ans: "A" },
        { q: "Что такое лёгкие?", opts: ["A) Дыхание", "B) Пищеварение", "C) Кровообращение", "D) Выделение"], ans: "A" },
        { q: "Что такое кровь?", opts: ["A) Ткань", "B) Орган", "C) Клетка", "D) Система"], ans: "A" },
        { q: "Что такое бактерия?", opts: ["A) Одноклеточный", "B) Вирус", "C) Гриб", "D) Растение"], ans: "A" }
      ],
      2: [
        { q: "Что такое митоз?", opts: ["A) Деление клетки", "B) Дыхание", "C) Питание", "D) Рост"], ans: "A" },
        { q: "Что такое мейоз?", opts: ["A) Деление с уменьшением хромосом", "B) Митоз", "C) Дыхание", "D) Питание"], ans: "A" },
        { q: "Что такое генотип?", opts: ["A) Набор генов", "B) Внешний вид", "C) Фенотип", "D) Мутация"], ans: "A" },
        { q: "Что такое фенотип?", opts: ["A) Внешний признак", "B) Генотип", "C) Мутация", "D) Ген"], ans: "A" },
        { q: "Что такое мутация?", opts: ["A) Изменение ДНК", "B) Деление", "C) Дыхание", "D) Питание"], ans: "A" },
        { q: "Что такое симбиоз?", opts: ["A) Совместное существование", "B) Паразитизм", "C) Хищничество", "D) Конкуренция"], ans: "A" },
        { q: "Что такое паразитизм?", opts: ["A) Один за счёт другого", "B) Симбиоз", "C) Хищничество", "D) Конкуренция"], ans: "A" },
        { q: "Что такое пищевая цепь?", opts: ["A) Последовательность питания", "B) Симбиоз", "C) Паразитизм", "D) Конкуренция"], ans: "A" },
        { q: "Что такое биогеоценоз?", opts: ["A) Экосистема", "B) Организм", "C) Клетка", "D) Ткань"], ans: "A" },
        { q: "Что такое дыхание?", opts: ["A) Окисление органики", "B) Фотосинтез", "C) Размножение", "D) Рост"], ans: "A" },
        { q: "Что такое выделение?", opts: ["A) Удаление продуктов обмена", "B) Питание", "C) Дыхание", "D) Рост"], ans: "A" },
        { q: "Что такое размножение?", opts: ["A) Воспроизведение", "B) Рост", "C) Развитие", "D) Питание"], ans: "A" },
        { q: "Что такое рост?", opts: ["A) Увеличение размеров", "B) Размножение", "C) Развитие", "D) Питание"], ans: "A" },
        { q: "Что такое развитие?", opts: ["A) Качественные изменения", "B) Рост", "C) Размножение", "D) Питание"], ans: "A" },
        { q: "Что такое обмен веществ?", opts: ["A) Совокупность реакций", "B) Рост", "C) Размножение", "D) Дыхание"], ans: "A" },
        { q: "Что такое гормон?", opts: ["A) Активное вещество", "B) Фермент", "C) Витамин", "D) Белок"], ans: "A" },
        { q: "Что такое фермент?", opts: ["A) Катализатор", "B) Гормон", "C) Витамин", "D) Белок"], ans: "A" },
        { q: "Что такое ткань?", opts: ["A) Группа клеток", "B) Орган", "C) Система", "D) Организм"], ans: "A" }
      ],
      3: [
        { q: "Что такое транскрипция?", opts: ["A) Синтез РНК на ДНК", "B) Синтез белка", "C) Репликация", "D) Мутация"], ans: "A" },
        { q: "Что такое трансляция?", opts: ["A) Синтез белка", "B) Синтез РНК", "C) Репликация", "D) Мутация"], ans: "A" },
        { q: "Что такое репликация?", opts: ["A) Удвоение ДНК", "B) Синтез РНК", "C) Синтез белка", "D) Мутация"], ans: "A" },
        { q: "Что такое ген?", opts: ["A) Участок ДНК", "B) Белок", "C) РНК", "D) Хромосома"], ans: "A" },
        { q: "Что такое хромосома?", opts: ["A) ДНК + белки", "B) Ген", "C) РНК", "D) Белок"], ans: "A" },
        { q: "Что такое популяция?", opts: ["A) Группа одного вида", "B) Биоценоз", "C) Экосистема", "D) Организм"], ans: "A" },
        { q: "Что такое биоценоз?", opts: ["A) Сообщество организмов", "B) Популяция", "C) Экосистема", "D) Организм"], ans: "A" },
        { q: "Что такое биосфера?", opts: ["A) Оболочка Земли с жизнью", "B) Экосистема", "C) Популяция", "D) Организм"], ans: "A" }
      ]
    },
    chance: [["🔬 Открытие: +$150", 150], ["🏆 Нобелевка: +$300", 300], ["🧬 Опыт: +$100", 100], ["💥 Неудача: −$200", -200], ["🏅 Грант: +$250", 250], ["🌪 Катастрофа: −$180", -180], ["💡 Инсайт: +$200", 200], ["📉 Потеря: −$120", -120]],
    treasury: [["💰 Грант: +$80", 80], ["🧾 Налог: −$100", -100], ["🎁 Премия: +$60", 60], ["🛠 Ремонт: −$90", -90], ["📈 Рост: +$70", 70], ["🔧 Оборудование: −$110", -110]]
  },
  physics: {
    id: "physics", title: "ФИЗИКА", subtitle: "// PHYSICS", startMoney: 1500, icon: "⚛️",
    buildingLevel1: { name: "Опыт", emoji: "⚗️" }, buildingLevel2: { name: "Закон", emoji: "⚛️" },
    board: [
      { name: "⚛️ СТАРТ", type: "corner", color: "#2d3238" },
      { name: "МЕХАНИКА", type: "company", price: 60, rent: 4, color: "#8b4513", group: "Коричневый", difficulty: 1 },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "КИНЕМАТИКА", type: "company", price: 60, rent: 6, color: "#8b4513", group: "Коричневый", difficulty: 1 },
      { name: "🧾 НАЛОГ", type: "tax", color: "#2d3238" },
      { name: "ДИНАМИКА", type: "company", price: 100, rent: 10, color: "#87ceeb", group: "Голубой", difficulty: 1 },
      { name: "🔭 ТЕЛЕСКОП", type: "telescope", color: "#ff8c00" },
      { name: "СТАТИКА", type: "company", price: 100, rent: 10, color: "#87ceeb", group: "Голубой", difficulty: 2 },
      { name: "ГИДРОСТАТИКА", type: "company", price: 120, rent: 12, color: "#87ceeb", group: "Голубой", difficulty: 2 },
      { name: "❌ ОШИБКА", type: "error", color: "#ff8c00" },
      { name: "ТЕРМОДИНАМИКА", type: "company", price: 140, rent: 14, color: "#ff69b4", group: "Розовый", difficulty: 2 },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "МОЛЕКУЛЯРКА", type: "company", price: 140, rent: 14, color: "#ff69b4", group: "Розовый", difficulty: 2 },
      { name: "ЭЛЕКТРИЧЕСТВО", type: "company", price: 160, rent: 16, color: "#ff69b4", group: "Розовый", difficulty: 2 },
      { name: "🔬 ЛАБОРАТОРИЯ", type: "lab", color: "#2d3238" },
      { name: "МАГНЕТИЗМ", type: "company", price: 180, rent: 18, color: "#ffa500", group: "Оранжевый", difficulty: 2 },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "ОПТИКА", type: "company", price: 180, rent: 18, color: "#ffa500", group: "Оранжевый", difficulty: 2 },
      { name: "💥 СБОЙ", type: "experiment_fail", color: "#ff8c00" },
      { name: "КОЛЕБАНИЯ", type: "company", price: 200, rent: 20, color: "#ff0000", group: "Красный", difficulty: 2 },
      { name: "🏆 ОЛИМПИАДА", type: "olympiad", color: "#2d3238" },
      { name: "ВОЛНЫ", type: "company", price: 200, rent: 20, color: "#ff0000", group: "Красный", difficulty: 2 },
      { name: "КВАНТОВАЯ МЕХАНИКА", type: "company", price: 220, rent: 22, color: "#ff0000", group: "Красный", difficulty: 3 },
      { name: "🔋 БАТАРЕЯ", type: "battery", color: "#ff8c00" },
      { name: "ТЕОРИЯ ОТНОСИТЕЛЬНОСТИ", type: "company", price: 240, rent: 24, color: "#ffd700", group: "Жёлтый", difficulty: 3 },
      { name: "ЯДЕРНАЯ ФИЗИКА", type: "company", price: 260, rent: 26, color: "#ffd700", group: "Жёлтый", difficulty: 3 },
      { name: "ЭЛЕМЕНТАРНЫЕ ЧАСТИЦЫ", type: "company", price: 280, rent: 28, color: "#ffd700", group: "Жёлтый", difficulty: 3 },
      { name: "АСТРОФИЗИКА", type: "company", price: 300, rent: 30, color: "#228b22", group: "Зелёный", difficulty: 3 },
      { name: "КОСМОЛОГИЯ", type: "company", price: 320, rent: 32, color: "#228b22", group: "Зелёный", difficulty: 3 },
      { name: "КВАНТОВАЯ ТЕОРИЯ ПОЛЯ", type: "company", price: 350, rent: 35, color: "#1e3a8a", group: "Тёмно-синий", difficulty: 3 },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🏁 ФИНИШ", type: "corner", color: "#2d3238" }
    ],
    questions: {
      1: [
        { q: "Что такое скорость?", opts: ["A) Путь в единицу времени", "B) Ускорение", "C) Сила", "D) Масса"], ans: "A" },
        { q: "Что такое сила?", opts: ["A) Мера взаимодействия", "B) Скорость", "C) Масса", "D) Ускорение"], ans: "A" },
        { q: "Что такое масса?", opts: ["A) Мера инертности", "B) Сила", "C) Скорость", "D) Ускорение"], ans: "A" },
        { q: "Что такое ускорение?", opts: ["A) Изменение скорости", "B) Путь", "C) Сила", "D) Масса"], ans: "A" },
        { q: "Что такое энергия?", opts: ["A) Мера движения", "B) Сила", "C) Масса", "D) Скорость"], ans: "A" },
        { q: "Что такое работа?", opts: ["A) Сила × путь", "B) Энергия", "C) Мощность", "D) Скорость"], ans: "A" },
        { q: "Что такое мощность?", opts: ["A) Работа в единицу времени", "B) Энергия", "C) Сила", "D) Скорость"], ans: "A" },
        { q: "Что такое плотность?", opts: ["A) Масса в объёме", "B) Вес", "C) Сила", "D) Давление"], ans: "A" },
        { q: "Что такое давление?", opts: ["A) Сила на площадь", "B) Плотность", "C) Работа", "D) Мощность"], ans: "A" },
        { q: "Что такое температура?", opts: ["A) Мера нагрева", "B) Давление", "C) Объём", "D) Плотность"], ans: "A" },
        { q: "Что такое ток?", opts: ["A) Движение зарядов", "B) Напряжение", "C) Сопротивление", "D) Мощность"], ans: "A" },
        { q: "Что такое напряжение?", opts: ["A) Разность потенциалов", "B) Ток", "C) Сопротивление", "D) Мощность"], ans: "A" },
        { q: "Что такое свет?", opts: ["A) Электромагнитная волна", "B) Звук", "C) Ток", "D) Тепло"], ans: "A" },
        { q: "Что такое звук?", opts: ["A) Механическая волна", "B) Свет", "C) Ток", "D) Тепло"], ans: "A" }
      ],
      2: [
        { q: "Формула скорости?", opts: ["A) v=s/t", "B) v=s·t", "C) v=t/s", "D) v=s+t"], ans: "A" },
        { q: "Формула силы?", opts: ["A) F=ma", "B) F=m/a", "C) F=a/m", "D) F=m+a"], ans: "A" },
        { q: "Формула работы?", opts: ["A) A=F·s", "B) A=F/s", "C) A=s/F", "D) A=F+s"], ans: "A" },
        { q: "Формула мощности?", opts: ["A) N=A/t", "B) N=A·t", "C) N=t/A", "D) N=A+t"], ans: "A" },
        { q: "Формула плотности?", opts: ["A) ρ=m/V", "B) ρ=m·V", "C) ρ=V/m", "D) ρ=m+V"], ans: "A" },
        { q: "Формула давления?", opts: ["A) p=F/S", "B) p=F·S", "C) p=S/F", "D) p=F+S"], ans: "A" },
        { q: "Закон Ома?", opts: ["A) I=U/R", "B) I=U·R", "C) I=R/U", "D) I=U+R"], ans: "A" },
        { q: "Закон сохранения энергии?", opts: ["A) Энергия не исчезает", "B) Растёт", "C) Уменьшается", "D) Постоянна"], ans: "A" },
        { q: "Закон Паскаля?", opts: ["A) Давление передаётся", "B) Растёт", "C) Падает", "D) Постоянно"], ans: "A" },
        { q: "Закон Архимеда?", opts: ["A) Выталкивающая сила", "B) Давление", "C) Плотность", "D) Ток"], ans: "A" },
        { q: "Кинетическая энергия?", opts: ["A) mv²/2", "B) mv", "C) m/v", "D) m+v"], ans: "A" },
        { q: "Потенциальная энергия?", opts: ["A) mgh", "B) mg/h", "C) m/g", "D) m+g"], ans: "A" },
        { q: "Что такое инерция?", opts: ["A) Сохранение движения", "B) Изменение", "C) Сила", "D) Масса"], ans: "A" },
        { q: "Что такое импульс?", opts: ["A) m·v", "B) Сила", "C) Энергия", "D) Работа"], ans: "A" },
        { q: "Что такое трение?", opts: ["A) Сила сопротивления", "B) Ускорение", "C) Скорость", "D) Масса"], ans: "A" },
        { q: "Что такое сопротивление?", opts: ["A) Противодействие току", "B) Напряжение", "C) Мощность", "D) Заряд"], ans: "A" },
        { q: "Что такое ёмкость?", opts: ["A) Накопление заряда", "B) Ток", "C) Напряжение", "D) Мощность"], ans: "A" },
        { q: "Что такое частота?", opts: ["A) Колебаний в секунду", "B) Длина волны", "C) Скорость", "D) Период"], ans: "A" }
      ],
      3: [
        { q: "Что такое энтропия?", opts: ["A) Мера беспорядка", "B) Энергия", "C) Работа", "D) Мощность"], ans: "A" },
        { q: "Что такое фотон?", opts: ["A) Квант света", "B) Электрон", "C) Протон", "D) Нейтрон"], ans: "A" },
        { q: "Теория относительности?", opts: ["A) Эйнштейна", "B) Ньютона", "C) Галилея", "D) Кеплера"], ans: "A" },
        { q: "Что такое квант?", opts: ["A) Порция энергии", "B) Частица", "C) Волна", "D) Поле"], ans: "A" },
        { q: "Что такое античастица?", opts: ["A) Противоположный заряд", "B) Фотон", "C) Электрон", "D) Протон"], ans: "A" },
        { q: "Бозон Хиггса?", opts: ["A) Частица поля Хиггса", "B) Фотон", "C) Электрон", "D) Протон"], ans: "A" },
        { q: "Тёмная материя?", opts: ["A) Невидимая материя", "B) Антиматерия", "C) Энергия", "D) Свет"], ans: "A" },
        { q: "Большой взрыв?", opts: ["A) Начало Вселенной", "B) Взрыв звезды", "C) Взрыв планеты", "D) Взрыв атома"], ans: "A" }
      ]
    },
    chance: [["🔬 Опыт: +$150", 150], ["🏆 Нобелевка: +$300", 300], ["⚛️ Открытие: +$100", 100], ["💥 Неудача: −$200", -200], ["🏅 Грант: +$250", 250], ["🌪 Авария: −$180", -180], ["💡 Инсайт: +$200", 200], ["📉 Потеря: −$120", -120]],
    treasury: [["💰 Грант: +$80", 80], ["🧾 Налог: −$100", -100], ["🎁 Премия: +$60", 60], ["🛠 Ремонт: −$90", -90], ["📈 Рост: +$70", 70], ["🔧 Оборудование: −$110", -110]]
  },
  school: {
    id: "school", title: "ШКОЛА", subtitle: "// SCHOOL MIX", startMoney: 1500, icon: "🎓",
    buildingLevel1: { name: "Класс", emoji: "📚" }, buildingLevel2: { name: "Школа", emoji: "🏫" },
    board: [
      { name: "🎓 СТАРТ", type: "corner", color: "#2d3238" },
      { name: "МАТЕМАТИКА", type: "company", price: 60, rent: 4, color: "#8b4513", group: "Коричневый", difficulty: 1 },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "РУССКИЙ", type: "company", price: 60, rent: 6, color: "#8b4513", group: "Коричневый", difficulty: 1 },
      { name: "🧾 НАЛОГ", type: "tax", color: "#2d3238" },
      { name: "ЛИТЕРАТУРА", type: "company", price: 100, rent: 10, color: "#87ceeb", group: "Голубой", difficulty: 1 },
      { name: "📖 БИБЛИОТЕКА", type: "library", color: "#ff8c00" },
      { name: "ИСТОРИЯ", type: "company", price: 100, rent: 10, color: "#87ceeb", group: "Голубой", difficulty: 2 },
      { name: "ГЕОГРАФИЯ", type: "company", price: 120, rent: 12, color: "#87ceeb", group: "Голубой", difficulty: 2 },
      { name: "❌ ОШИБКА", type: "error", color: "#ff8c00" },
      { name: "БИОЛОГИЯ", type: "company", price: 140, rent: 14, color: "#ff69b4", group: "Розовый", difficulty: 2 },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "ФИЗИКА", type: "company", price: 140, rent: 14, color: "#ff69b4", group: "Розовый", difficulty: 2 },
      { name: "ХИМИЯ", type: "company", price: 160, rent: 16, color: "#ff69b4", group: "Розовый", difficulty: 2 },
      { name: "🔬 ЛАБОРАТОРИЯ", type: "lab", color: "#2d3238" },
      { name: "ИНФОРМАТИКА", type: "company", price: 180, rent: 18, color: "#ffa500", group: "Оранжевый", difficulty: 2 },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "АНГЛИЙСКИЙ", type: "company", price: 180, rent: 18, color: "#ffa500", group: "Оранжевый", difficulty: 2 },
      { name: "💥 ОШИБКА", type: "text_error", color: "#ff8c00" },
      { name: "ФИЗКУЛЬТУРА", type: "company", price: 200, rent: 20, color: "#ff0000", group: "Красный", difficulty: 2 },
      { name: "🏆 ОЛИМПИАДА", type: "olympiad", color: "#2d3238" },
      { name: "МУЗЫКА", type: "company", price: 200, rent: 20, color: "#ff0000", group: "Красный", difficulty: 2 },
      { name: "ИЗО", type: "company", price: 220, rent: 22, color: "#ff0000", group: "Красный", difficulty: 3 },
      { name: "🎨 ГАЛЕРЕЯ", type: "gallery", color: "#ff8c00" },
      { name: "ТРУДЫ", type: "company", price: 240, rent: 24, color: "#ffd700", group: "Жёлтый", difficulty: 3 },
      { name: "ОБЖ", type: "company", price: 260, rent: 26, color: "#ffd700", group: "Жёлтый", difficulty: 3 },
      { name: "АСТРОНОМИЯ", type: "company", price: 280, rent: 28, color: "#ffd700", group: "Жёлтый", difficulty: 3 },
      { name: "ЭКОНОМИКА", type: "company", price: 300, rent: 30, color: "#228b22", group: "Зелёный", difficulty: 3 },
      { name: "ПРАВО", type: "company", price: 320, rent: 32, color: "#228b22", group: "Зелёный", difficulty: 3 },
      { name: "ФИЛОСОФИЯ", type: "company", price: 350, rent: 35, color: "#1e3a8a", group: "Тёмно-синий", difficulty: 3 },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🎴 КАЗНА", type: "treasury", color: "#9b59b6" },
      { name: "🎴 ШАНС", type: "chance", color: "#9b59b6" },
      { name: "🏁 ФИНИШ", type: "corner", color: "#2d3238" }
    ],
    questions: {
      1: [
        { q: "7 × 8?", opts: ["A) 54", "B) 56", "C) 48", "D) 64"], ans: "B" },
        { q: "Сколько падежей в русском?", opts: ["A) 5", "B) 6", "C) 7", "D) 4"], ans: "B" },
        { q: "Кто написал «Евгения Онегина»?", opts: ["A) Лермонтов", "B) Пушкин", "C) Гоголь", "D) Толстой"], ans: "B" },
        { q: "Самый большой океан?", opts: ["A) Атлантический", "B) Индийский", "C) Тихий", "D) Северный"], ans: "C" },
        { q: "Год начала Второй мировой?", opts: ["A) 1914", "B) 1939", "C) 1945", "D) 1918"], ans: "B" },
        { q: "Сколько бит в байте?", opts: ["A) 4", "B) 8", "C) 16", "D) 10"], ans: "B" },
        { q: "Что такое клетка?", opts: ["A) Единица строения", "B) Орган", "C) Ткань", "D) Организм"], ans: "A" },
        { q: "Что такое скорость?", opts: ["A) Путь в единицу времени", "B) Ускорение", "C) Сила", "D) Масса"], ans: "A" },
        { q: "Столица Франции?", opts: ["A) Лондон", "B) Париж", "C) Берлин", "D) Мадрид"], ans: "B" },
        { q: "Часть речи — действие?", opts: ["A) Существительное", "B) Глагол", "C) Прилагательное", "D) Наречие"], ans: "B" },
        { q: "Что такое фотосинтез?", opts: ["A) Образование органики", "B) Дыхание", "C) Размножение", "D) Рост"], ans: "A" },
        { q: "Сколько сторон у треугольника?", opts: ["A) 2", "B) 3", "C) 4", "D) 5"], ans: "B" }
      ],
      2: [
        { q: "Что такое митоз?", opts: ["A) Деление клетки", "B) Дыхание", "C) Питание", "D) Рост"], ans: "A" },
        { q: "Падеж «кому?»", opts: ["A) Именительный", "B) Родительный", "C) Дательный", "D) Винительный"], ans: "C" },
        { q: "Сумма углов треугольника?", opts: ["A) 90", "B) 180", "C) 270", "D) 360"], ans: "B" },
        { q: "Кто крестил Русь?", opts: ["A) Иван Грозный", "B) Владимир Святой", "C) Пётр I", "D) Ярослав Мудрый"], ans: "B" },
        { q: "Формула скорости?", opts: ["A) v=s/t", "B) v=s·t", "C) v=t/s", "D) v=s+t"], ans: "A" },
        { q: "Система счисления в процессоре?", opts: ["A) 10-я", "B) 8-я", "C) 2-я", "D) 16-я"], ans: "C" },
        { q: "Права root в Linux?", opts: ["A) admin", "B) sudo", "C) rootgo", "D) access"], ans: "B" },
        { q: "Кто автор «Героя нашего времени»?", opts: ["A) Пушкин", "B) Лермонтов", "C) Гоголь", "D) Толстой"], ans: "B" },
        { q: "Пролив между Европой и Азией?", opts: ["A) Босфор", "B) Гибралтар", "C) Магелланов", "D) Берингов"], ans: "A" },
        { q: "Что такое деепричастие?", opts: ["A) Форма глагола", "B) Часть речи", "C) Форма прилагательного", "D) Наречие"], ans: "A" },
        { q: "2⁵?", opts: ["A) 16", "B) 24", "C) 32", "D) 64"], ans: "C" },
        { q: "Что такое генотип?", opts: ["A) Набор генов", "B) Внешний вид", "C) Фенотип", "D) Мутация"], ans: "A" },
        { q: "Формула силы?", opts: ["A) F=ma", "B) F=m/a", "C) F=a/m", "D) F=m+a"], ans: "A" },
        { q: "Падеж «книгой»?", opts: ["A) Именительный", "B) Родительный", "C) Творительный", "D) Предложный"], ans: "C" },
        { q: "Битва на Куликовом поле?", opts: ["A) 1240", "B) 1380", "C) 1480", "D) 1380"], ans: "B" },
        { q: "Кто автор «Ревизора»?", opts: ["A) Гоголь", "B) Островский", "C) Чехов", "D) Горький"], ans: "A" },
        { q: "Где Мачу-Пикчу?", opts: ["A) Мексика", "B) Перу", "C) Чили", "D) Бразилия"], ans: "B" },
        { q: "Закон Ома?", opts: ["A) I=U/R", "B) I=U·R", "C) I=R/U", "D) I=U+R"], ans: "A" }
      ],
      3: [
        { q: "Что такое энтропия?", opts: ["A) Мера беспорядка", "B) Энергия", "C) Работа", "D) Мощность"], ans: "A" },
        { q: "Что такое матрица?", opts: ["A) Таблица чисел", "B) Число", "C) Функция", "D) Фигура"], ans: "A" },
        { q: "Последний император России?", opts: ["A) Александр III", "B) Николай II", "C) Пётр III", "D) Павел I"], ans: "B" },
        { q: "Что такое транскрипция?", opts: ["A) Синтез РНК на ДНК", "B) Синтез белка", "C) Репликация", "D) Мутация"], ans: "A" },
        { q: "Шифрование в HTTPS?", opts: ["A) MD5", "B) AES", "C) SHA-1", "D) DES"], ans: "B" },
        { q: "Что такое акмеизм?", opts: ["A) Литературное течение", "B) Жанр", "C) Род", "D) Размер"], ans: "A" },
        { q: "Что такое историзм?", opts: ["A) Устаревшее слово", "B) Синоним", "C) Антоним", "D) Неологизм"], ans: "A" },
        { q: "Канал между Средиземным и Красным?", opts: ["A) Панамский", "B) Суэцкий", "C) Кильский", "D) Коринфский"], ans: "B" }
      ]
    },
    chance: [["🎓 Успех: +$150", 150], ["🏆 Награда: +$300", 300], ["📖 Знание: +$100", 100], ["❌ Ошибка: −$200", -200], ["🏅 Грамота: +$250", 250], ["📉 Потеря: −$180", -180], ["💡 Идея: +$200", 200], ["📉 Провал: −$120", -120]],
    treasury: [["💰 Премия: +$80", 80], ["🧾 Штраф: −$100", -100], ["🎁 Подарок: +$60", 60], ["🛠 Ремонт: −$90", -90], ["📈 Успех: +$70", 70], ["🔧 Учебники: −$110", -110]]
  }
};

// ==================== СЛУЖЕБНЫЕ ====================
const SERVER_COST = 100, DATACENTER_COST = 300;
const SAVE_KEY = "monopoly_save";
const SAVE_VERSION = 9;
const GRID_COLS = 11, GRID_ROWS = 11;

let state = null, numPlayers = 2, currentTheme = THEMES.it;
const playerConfigs = Array.from({ length: 4 }, (_, i) => ({ name: TOKEN_NAMES[i], isAI: false }));
let sessionId = 0, aiTimer = null, modalResolve = null, audioContext = null;
const CANCELLED = Symbol("cancelled");
const $ = id => document.getElementById(id);

let BOARD_DATA = [], BOARD_SIZE = 0, GROUP_COUNTS = {}, GROUPS = [], GRID_POSITIONS = [];

function initThemeData(theme) {
  currentTheme = theme;
  BOARD_DATA = theme.board;
  BOARD_SIZE = BOARD_DATA.length;
  GROUP_COUNTS = {}; GROUPS = [];
  for (const cell of BOARD_DATA) {
    if (cell.type === "company" && cell.group) {
      if (!GROUP_COUNTS[cell.group]) { GROUP_COUNTS[cell.group] = 0; GROUPS.push(cell.group); }
      GROUP_COUNTS[cell.group]++;
    }
  }
  (function spreadSpecials() {
    const corners = new Set([0, 10, 20, 30]);
    const cnt = {}; BOARD_DATA.forEach((c, i) => { if (!corners.has(i) && c.type !== "company") cnt[c.type] = (cnt[c.type] || 0) + 1; });
    const sp = c => c.type !== "company";
    const bad = i => { const c = BOARD_DATA[i]; if (corners.has(i) || !sp(c) || cnt[c.type] < 3) return false;
      const n = BOARD_DATA.length; const a = BOARD_DATA[(i + n - 1) % n], b = BOARD_DATA[(i + 1) % n]; return a.type === c.type || b.type === c.type; };
    const ok = j => { const n = BOARD_DATA.length; return !corners.has(j) && BOARD_DATA[j].type === "company" && !sp(BOARD_DATA[(j + n - 1) % n]) && !sp(BOARD_DATA[(j + 1) % n]); };
    BOARD_DATA = BOARD_DATA.slice();
    for (let i = 1; i < BOARD_DATA.length; i++) {
      if (!bad(i)) continue;
      for (let d = 1; d < 20; d++) for (const j of [i + d, i - d]) {
        if (j < 1 || j >= BOARD_DATA.length || !ok(j)) continue;
        const tmp = BOARD_DATA[i]; BOARD_DATA[i] = BOARD_DATA[j]; BOARD_DATA[j] = tmp; d = 99; break;
      }
    }
  })();
  GRID_POSITIONS = [];
  for (let i = 0; i < 11; i++) GRID_POSITIONS.push([i, 10]);
  for (let i = 9; i >= 1; i--) GRID_POSITIONS.push([10, i]);
  for (let i = 10; i >= 0; i--) GRID_POSITIONS.push([i, 0]);
  for (let i = 1; i <= 9; i++) GRID_POSITIONS.push([0, i]);
}

function escapeHTML(v) { return String(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function randomItem(a) { return a[Math.floor(Math.random() * a.length)]; }
function currentPlayer() { return state?.players[state.currentPlayerIdx] || null; }
function getPlayer(id) { return state?.players.find(p => p.id === id) || null; }
function activePlayers() { return state ? state.players.filter(p => !p.bankrupt) : []; }
function assertSession(t) { if (t !== sessionId || !state) throw CANCELLED; }
async function wait(ms, t) { await new Promise(r => setTimeout(r, ms)); assertSession(t); }
function stopSession() { sessionId++; clearTimeout(aiTimer); aiTimer = null; closeModal(null); }
function reportError(e) { if (e === CANCELLED) return; console.error("MONOPOLY:", e); if (state) { state.phase = "error"; updateUI(); } openDialog("Ошибка", `<div class="modal-info">${escapeHTML(e instanceof Error ? e.message : String(e))}<br><br>Подробности в консоли.</div>`); }

function showToast(message, type = "info") {
  let container = document.querySelector(".toast-container");
  if (!container) { container = document.createElement("div"); container.className = "toast-container"; document.body.appendChild(container); }
  const toast = document.createElement("div");
  toast.className = "toast"; toast.textContent = message;
  if (type === "error") toast.style.borderColor = "#ff5555";
  if (type === "success") toast.style.borderColor = "#00ff88";
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

function launchConfetti() {
  const c = document.createElement("div"); c.className = "confetti";
  const colors = ["#00ff88", "#00bfff", "#b967ff", "#d4a017", "#ff5555", "#ffcc00"];
  for (let i = 0; i < 80; i++) {
    const p = document.createElement("div"); p.className = "confetti-piece";
    p.style.left = Math.random() * 100 + "%";
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.animationDelay = Math.random() * 0.5 + "s";
    p.style.animationDuration = (2 + Math.random() * 2) + "s";
    c.appendChild(p);
  }
  document.body.appendChild(c);
  setTimeout(() => c.remove(), 4000);
}

function playSound(kind) {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!audioContext || audioContext.state === "closed") audioContext = new AC();
    if (audioContext.state === "suspended") audioContext.resume().catch(() => {});
    const o = audioContext.createOscillator(), g = audioContext.createGain();
    const freqs = { roll: 600, success: 900, error: 250, buy: 800, dice: 450, money: 1100, win: 1300, point: 1500, auction: 1000, trade: 1200 };
    const now = audioContext.currentTime;
    o.frequency.value = freqs[kind] || 500;
    g.gain.setValueAtTime(0.045, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    o.connect(g); g.connect(audioContext.destination);
    o.start(now); o.stop(now + 0.09);
    o.onended = () => { o.disconnect(); g.disconnect(); };
  } catch (e) {}
}

function closeModal(result = null) {
  const resolve = modalResolve; modalResolve = null;
  $("modal-overlay").classList.remove("active");
  $("modal-box").innerHTML = "";
  if (resolve) resolve(result);
}
function openDialog(title, body, buttons = [{ label: "[ OK ]", value: "ok", kind: "primary" }]) {
  closeModal(null);
  const box = $("modal-box");
  box.innerHTML = `<h3 id="modal-title">${escapeHTML(title)}</h3><div class="modal-content">${body}</div><div class="modal-buttons"></div>`;
  const actions = box.querySelector(".modal-buttons");
  const promise = new Promise(r => { modalResolve = r; });
  for (const a of buttons) {
    const b = document.createElement("button");
    b.type = "button"; b.className = `btn-${a.kind || "secondary"}`; b.textContent = a.label; b.disabled = Boolean(a.disabled);
    b.addEventListener("click", () => { const r = typeof a.value === "function" ? a.value() : a.value; if (r !== undefined) closeModal(r); });
    actions.appendChild(b);
  }
  $("modal-overlay").classList.add("active");
  const first = actions.querySelector("button:not(:disabled)");
  if (first) first.focus();
  return promise;
}
async function gameDialog(token, title, body, buttons) {
  assertSession(token);
  const r = await openDialog(title, body, buttons);
  assertSession(token);
  return r;
}
async function gameNotice(token, player, title, body) {
  updateUI();
  if (!player.isAI) await gameDialog(token, title, body);
}

function pickQuestion(difficulty) {
  if (!state) return null;
  const used = state.usedQuestions || {};
  const pool = currentTheme.questions[difficulty] || currentTheme.questions[1];
  const key = `${currentTheme.id}-${difficulty}`;
  const usedSet = new Set(used[key] || []);
  const available = pool.filter((_, i) => !usedSet.has(i));
  if (!available.length) { used[key] = []; return randomItem(pool); }
  const idx = pool.indexOf(randomItem(available));
  usedSet.add(idx);
  used[key] = [...usedSet];
  state.usedQuestions = used;
  return pool[idx];
}
function questionProgress(d) {
  if (!state) return { done: 0, total: 0 };
  const pool = currentTheme.questions[d] || currentTheme.questions[1];
  const used = state.usedQuestions || {};
  const key = `${currentTheme.id}-${d}`;
  const done = (used[key] || []).length;
  return { done, total: pool.length };
}
function difficultyBadge(d) { return d === 1 ? "🟢" : d === 2 ? "🟡" : "🔴"; }

async function askQuestion(token, cell) {
  const q = pickQuestion(cell.difficulty || 1);
  if (!q) return null;
  const prog = questionProgress(cell.difficulty || 1);
  const optsHTML = q.opts.map(o => `<label><input type="radio" name="quiz-answer" value="${escapeHTML(o[0])}">${escapeHTML(o)}</label>`).join("");
  const timerHTML = `<div class="quiz-timer" id="quiz-timer"><div class="quiz-timer-bar" id="quiz-timer-bar"></div></div>`;
  const answer = await gameDialog(token, `🧠 ВОПРОС ${difficultyBadge(cell.difficulty || 1)}`,
    `<div class="modal-color-bar" style="background:${cell.color}"></div>
     <div class="quiz-progress">Сложность: ${difficultyBadge(cell.difficulty || 1)} | Использовано: ${prog.done} / ${prog.total}</div>
     ${timerHTML}
     <div class="quiz-question">${escapeHTML(q.q)}</div>
     <div class="quiz-options">${optsHTML}</div>
     <div id="quiz-warning" class="modal-warning"></div>`,
    [
      { label: "[ ОТВЕТИТЬ ]", kind: "primary", value: () => {
          const s = document.querySelector('input[name="quiz-answer"]:checked');
          if (!s) { $("quiz-warning").textContent = "Сначала выбери вариант ответа."; return undefined; }
          return s.value;
        } },
      { label: "[ ОТМЕНА ]", value: null }
    ]);
  if (answer === null) return null;
  const correct = answer === q.ans;
  if (correct) playSound("point");
  return { correct, question: q };
}
function correctAnswer(q) { return q.opts.find(o => o[0] === q.ans) || "?"; }

function renderPlayerConfig() {
  const c = $("players-config"); c.innerHTML = "";
  for (let i = 0; i < numPlayers; i++) {
    const row = document.createElement("div");
    row.className = `player-row p${i + 1}`;
    row.innerHTML = `<span class="name">${TOKEN_NAMES[i]}</span>
      <label><input type="checkbox" ${playerConfigs[i].isAI ? "checked" : ""}> ИИ-бот</label>`;
    row.querySelector("input").addEventListener("change", e => { playerConfigs[i].isAI = e.target.checked; });
    c.appendChild(row);
  }
}
function renderThemeSelector() {
  const c = $("theme-selector"); if (!c) return; c.innerHTML = "";
  Object.values(THEMES).forEach(theme => {
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = `theme-btn ${theme.id === currentTheme.id ? "active" : ""}`;
    btn.dataset.theme = theme.id;
    btn.innerHTML = `<strong>${theme.icon} ${escapeHTML(theme.title)}</strong><span>${escapeHTML(theme.subtitle)}</span>`;
    btn.addEventListener("click", () => {
      initThemeData(theme);
      renderThemeSelector();
      document.body.dataset.theme = theme.id;
      $("menu-status").textContent = `Тема: ${theme.title}. Готово к старту.`;
    });
    c.appendChild(btn);
  });
}
function initMenu() {
  initThemeData(currentTheme);
  const btns = document.querySelectorAll(".num-btn");
  btns.forEach(b => b.addEventListener("click", () => {
    btns.forEach(x => x.classList.remove("active"));
    b.classList.add("active"); numPlayers = Number(b.dataset.num); renderPlayerConfig();
  }));
  renderPlayerConfig(); renderThemeSelector(); refreshLoadButton();
  $("menu-status").textContent = `Тема: ${currentTheme.title}. Готово.`;
  document.body.dataset.theme = currentTheme.id;
  document.body.dataset.mode = "dark";
}
function showHelp() {
  if (state && state.phase !== "ready") return;
  openDialog("// HELP.md", `<div class="modal-info">
    <strong>Цель:</strong> остаться единственным игроком без банкротства.<br><br>
    🎲 БРОСИТЬ — 2 кубика (сумма 2–12).<br>
    🚀 Прохождение старта — +$200.<br><br>
    💼 Свободную компанию можно купить, взять через викторину или выставить на аукцион.<br>
    🟢🟡🔴 — сложность вопроса. Таймер 30 секунд.<br><br>
    🔨 АУКЦИОН: все игроки (включая ботов) делают закрытые ставки.<br>
    🤝 ОБМЕН: в STATS или по кнопке «Обмен».<br><br>
    🚨 Чужая компания: аренда или пентест.<br>
    🌟 Полный цвет группы → аренда ×2.<br>
    🏗 ${currentTheme.buildingLevel1.emoji} ${currentTheme.buildingLevel1.name} $${SERVER_COST} → ×3.<br>
    🏗 ${currentTheme.buildingLevel2.emoji} ${currentTheme.buildingLevel2.name} $${DATACENTER_COST} → ×4.<br>
    🏦 Залог 50%, выкуп 60%.<br>
    📊 STATS — балансы, вопросы, обмен.<br>
    💾 Сохранение между ходами.
  </div>`);
}
function showGameScreen() {
  $("menu-screen").classList.remove("active");
  $("game-screen").classList.add("active");
  $("game-title").textContent = currentTheme.icon + " " + currentTheme.title;
  $("game-subtitle").textContent = currentTheme.subtitle;
  $("game-title-2").textContent = currentTheme.icon + " " + currentTheme.title;
  document.body.dataset.theme = currentTheme.id;
}
function startGame() {
  try {
    stopSession();
    const players = Array.from({ length: numPlayers }, (_, i) => ({
      id: i, name: TOKEN_NAMES[i], money: currentTheme.startMoney, pos: 0,
      color: PLAYER_COLORS[i], companies: [], isAI: Boolean(playerConfigs[i].isAI), bankrupt: false
    }));
    state = {
      version: SAVE_VERSION, themeId: currentTheme.id, boardSize: BOARD_SIZE, players,
      currentPlayerIdx: 0, owners: {}, mortgagedCells: {}, buildings: {}, blockedCells: {},
      gameLog: [], balanceHistory: Object.fromEntries(players.map(p => [p.id, [currentTheme.startMoney]])),
      turnNumber: 1, dice1: 1, dice2: 1, diceSum: 2, phase: "ready", gameOver: false,
      usedQuestions: {}, stats: { questionsAsked: 0, questionsCorrect: 0 }
    };
    showGameScreen(); buildBoard(); addLog(`🎮 ${currentTheme.title}: игра началась!`);
    updateUI(); drawInitialDice(); saveGame(true); scheduleAI();
  } catch (e) { reportError(e); }
}
function restartGame() {
  if (state) { numPlayers = state.players.length; state.players.forEach((p, i) => { playerConfigs[i].isAI = p.isAI; }); }
  startGame();
}
function backToMenu() {
  stopSession(); state = null;
  $("game-screen").classList.remove("active");
  $("menu-screen").classList.add("active");
  document.body.dataset.theme = currentTheme.id;
  renderThemeSelector(); renderPlayerConfig(); refreshLoadButton();
}

function buildBoard() {
  if (GRID_POSITIONS.length !== BOARD_SIZE) throw new Error(`Размер поля: ${BOARD_SIZE} vs ${GRID_POSITIONS.length}.`);
  const board = $("board");
  // Удаляем старые клетки, оставляя центр
  [...board.children].forEach(child => { if (child.classList.contains("cell")) child.remove(); });
  BOARD_DATA.forEach((data, idx) => {
    const [col, row] = GRID_POSITIONS[idx];
    const cell = document.createElement("div");
    cell.id = `cell-${idx}`; cell.dataset.cell = String(idx);
    cell.className = `cell ${data.type === "company" ? "company" : data.type === "corner" ? "corner" : "service"}`;
    if (data.group) cell.dataset.group = data.group;
    cell.style.gridColumn = String(col + 1); cell.style.gridRow = String(row + 1);
    cell.innerHTML = `
      ${data.type === "company" ? `<div class="cell-color" style="background:${data.color}"></div>` : ""}
      <div class="cell-name">${data.type === "company" ? `<span class="diff-badge">${difficultyBadge(data.difficulty || 1)}</span>` : ""}${escapeHTML(data.name)}</div>
      ${data.type === "company" ? `<div class="cell-price">$${data.price}</div>` : ""}
      <div class="cell-owner"></div><div class="cell-buildings"></div><div class="cell-tokens"></div>`;
    board.appendChild(cell);
  });
}
function renderPanels() {
  if (!state) return;
  const left = $("left-panel"), right = $("right-panel");
  left.innerHTML = ""; right.innerHTML = "";
  const half = Math.ceil(state.players.length / 2);
  state.players.forEach((p, i) => {
    const card = document.createElement("div");
    const isActive = i === state.currentPlayerIdx && !p.bankrupt && !state.gameOver;
    card.className = ["player-card", isActive ? "active" : "", p.bankrupt ? "bankrupt" : ""].filter(Boolean).join(" ");
    card.style.borderColor = p.color;
    const companies = p.companies.length
      ? p.companies.map(ci => `<button type="button" class="asset-btn ${state.mortgagedCells[ci] ? "mortgaged" : ""}" data-asset="${ci}" style="border-left:3px solid ${BOARD_DATA[ci].color}">${state.mortgagedCells[ci] ? "🔒" : "·"} ${escapeHTML(BOARD_DATA[ci].name)}</button>`).join("")
      : "—";
    const monopolies = GROUPS.filter(g => checkMonopoly(p.id, g));
    const totalGroups = GROUPS.length;
    const progress = totalGroups ? (monopolies.length / totalGroups) * 100 : 0;
    card.innerHTML = `
      <div class="badge">&gt; ХОД &lt;</div>
      <div class="p-name" style="color:${p.color}">${escapeHTML(p.name)} ${p.isAI ? "[AI]" : ""}</div>
      <div class="p-money ${p.money < 0 ? "negative" : ""}">${p.bankrupt ? "БАНКРОТ" : `$${p.money}`}</div>
      <div class="mono-progress"><div class="mono-progress-bar" style="width:${progress}%"></div></div>
      <div class="p-section">// КОМПАНИИ</div><div class="p-list">${companies}</div>
      <div class="p-section">// МОНОПОЛИИ</div><div class="p-list">${monopolies.length ? monopolies.map(g => `<div style="color:${BOARD_DATA.find(c=>c.group===g).color}">★ ${escapeHTML(g)}</div>`).join("") : "—"}</div>`;
    (i < half ? left : right).appendChild(card);
  });
}
function updateControls() {
  if (!state) return;
  const p = currentPlayer();
  const ready = state.phase === "ready" && !state.gameOver;
  const human = ready && p && !p.isAI && !p.bankrupt;
  $("roll-btn").disabled = !human;
  $("stats-btn").disabled = !ready;
  $("help-game-btn").disabled = !ready;
  $("save-btn").disabled = !ready;
  $("trade-btn").disabled = !human;
}
function updateUI() {
  if (!state) return;
  const p = currentPlayer();
  if (p) {
    $("turn-info").textContent = state.gameOver ? "> GAME OVER" : `> T${state.turnNumber} | ${p.name}${p.isAI ? " [AI]" : ""} | 🎲${state.diceSum}`;
    $("turn-info").style.color = p.color;
  }
  renderPanels();
  BOARD_DATA.forEach((data, idx) => {
    const cell = $(`cell-${idx}`); if (!cell) return;
    const tokensEl = cell.querySelector(".cell-tokens");
    if (!tokensEl) return;
    tokensEl.innerHTML = "";
    state.players.filter(x => !x.bankrupt && x.pos === idx).forEach(x => {
      const t = document.createElement("span");
      t.className = "token"; t.style.setProperty("--token-color", x.color);
      tokensEl.appendChild(t);
    });
    const b = state.buildings[idx] || { houses: 0, hotels: 0 };
    const bEl = cell.querySelector(".cell-buildings");
    if (bEl) bEl.textContent = b.hotels ? currentTheme.buildingLevel2.emoji : b.houses ? currentTheme.buildingLevel1.emoji : "";
    const owner = getPlayer(getCellOwnerId(idx));
    const mortgaged = Boolean(state.mortgagedCells[idx]);
    const blocked = isCellBlocked(idx);
    cell.classList.toggle("blocked", blocked); cell.classList.toggle("mortgaged", mortgaged);
    const ol = cell.querySelector(".cell-owner");
    if (!ol) return;
    if (owner) {
      cell.style.borderColor = owner.color;
      cell.style.background = mortgaged ? "#1a1a1a" : "";
      cell.style.opacity = mortgaged ? "0.7" : "1";
      ol.textContent = `${owner.name}${mortgaged ? " 🔒" : ""}${blocked ? " ⚔️" : ""}`;
      ol.style.color = owner.color;
    } else {
      cell.style.borderColor = ""; cell.style.background = ""; cell.style.opacity = "1";
      ol.textContent = data.type === "company" ? "free" : ""; ol.style.color = "";
    }
  });
  renderLog(); updateControls();
}
function renderLog() {
  if (!state) return;
  $("log").innerHTML = state.gameLog.slice(-12).map(m => `<div>${escapeHTML(m)}</div>`).join("");
  $("log").scrollTop = $("log").scrollHeight;
}
function addLog(m) {
  if (!state) return;
  state.gameLog.push(m);
  if (state.gameLog.length > 100) state.gameLog.shift();
  renderLog();
  if (m.includes("🌟")) showToast(m, "success");
  if (m.includes("💀")) showToast(m, "error");
}

function getCellOwnerId(idx) { if (!state) return null; return Object.prototype.hasOwnProperty.call(state.owners, idx) ? state.owners[idx] : null; }
function checkMonopoly(pid, group) {
  const p = getPlayer(pid), req = GROUP_COUNTS[group];
  if (!p || p.bankrupt || !req) return false;
  const owned = p.companies.filter(ci => BOARD_DATA[ci].group === group && !state.mortgagedCells[ci]).length;
  return owned === req;
}
function isCellBlocked(idx) { return Boolean(state && state.blockedCells[idx] > state.turnNumber); }
function getRent(idx) {
  const cell = BOARD_DATA[idx];
  if (!state || !cell || cell.type !== "company" || state.mortgagedCells[idx] || isCellBlocked(idx)) return 0;
  const oid = getCellOwnerId(idx); if (oid === null) return 0;
  const b = state.buildings[idx] || { houses: 0, hotels: 0 };
  if (b.hotels) return cell.rent * 4;
  if (b.houses) return cell.rent * 3;
  return checkMonopoly(oid, cell.group) ? cell.rent * 2 : cell.rent;
}
function buyCompany(player, ci, price) {
  if (getCellOwnerId(ci) !== null) throw new Error("Уже принадлежит игроку.");
  player.money -= price; player.companies.push(ci); state.owners[ci] = player.id;
}
async function announceMonopoly(token, player, group) {
  if (!checkMonopoly(player.id, group)) return;
  playSound("success"); addLog(`🌟 ${player.name} собрал группу «${group}».`);
  await gameNotice(token, player, "🌟 МОНОПОЛИЯ!", `<div class="modal-info">${escapeHTML(player.name)} собрал группу «${escapeHTML(group)}»!<br><br>Аренда без построек ×2.<br>Доступно строительство ${currentTheme.buildingLevel1.name.toLowerCase()}ов.</div>`);
}
function mortgageCompany(player, ci) {
  if (getCellOwnerId(ci) !== player.id || state.mortgagedCells[ci]) return;
  const v = Math.floor(BOARD_DATA[ci].price * 0.5);
  player.money += v; state.mortgagedCells[ci] = true;
  addLog(`🏦 ${player.name} заложил ${BOARD_DATA[ci].name}: +$${v}.`);
  playSound("money");
}
async function manageProperty(ci) {
  if (!state || state.phase !== "ready" || state.gameOver) return;
  const p = currentPlayer();
  if (!p || p.isAI || getCellOwnerId(ci) !== p.id) return;
  const token = sessionId, cell = BOARD_DATA[ci];
  state.phase = "management"; updateControls();
  try {
    const mortgaged = Boolean(state.mortgagedCells[ci]);
    const amount = Math.floor(cell.price * (mortgaged ? 0.6 : 0.5));
    const choice = await gameDialog(token, "🏦 УПРАВЛЕНИЕ",
      `<div class="modal-info">${escapeHTML(cell.name)} <span style="color:${cell.color}">■ ${escapeHTML(cell.group)}</span><br>Баланс: $${p.money}<br><br>${mortgaged ? `Стоимость выкупа: $${amount}.` : `При залоге ты получишь $${amount}.<br>Заложенная не приносит аренду.`}</div>`,
      [
        { label: mortgaged ? `[ ВЫКУПИТЬ ] $${amount}` : `[ ЗАЛОЖИТЬ ] +$${amount}`, value: "confirm", kind: "primary", disabled: mortgaged && p.money < amount },
        { label: "[ НАЗАД ]", value: "cancel" }
      ]);
    if (choice === "confirm") {
      if (mortgaged) { p.money -= amount; delete state.mortgagedCells[ci]; addLog(`🏦 ${p.name} выкупил ${cell.name}.`); playSound("money"); }
      else mortgageCompany(p, ci);
    }
    assertSession(token); state.phase = "ready"; updateUI(); saveGame(true);
  } catch (e) { reportError(e); }
}

function drawDiceFace(ctx, cx, cy, r, value, color) {
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.fillStyle = "#1f2a35"; ctx.strokeStyle = color || "#00ff88"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.rect(cx - r, cy - r, r * 2, r * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,0.15)";
  ctx.beginPath(); ctx.moveTo(cx - r + 2, cy - r + 2); ctx.lineTo(cx + r - 2, cy - r + 2); ctx.lineTo(cx - r + 2, cy + r - 2); ctx.closePath(); ctx.fill();
  const dots = {
    1: [[0, 0]], 2: [[-0.5, -0.5], [0.5, 0.5]], 3: [[-0.5, -0.5], [0, 0], [0.5, 0.5]],
    4: [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]],
    5: [[-0.5, -0.5], [0.5, -0.5], [0, 0], [-0.5, 0.5], [0.5, 0.5]],
    6: [[-0.5, -0.6], [0.5, -0.6], [-0.5, 0], [0.5, 0], [-0.5, 0.6], [0.5, 0.6]]
  }[value] || [];
  ctx.fillStyle = color || "#00ff88";
  dots.forEach(([dx, dy]) => { ctx.beginPath(); ctx.arc(cx + dx * r, cy + dy * r, 7, 0, Math.PI * 2); ctx.fill(); });
}
function drawInitialDice() {
  const accent = getComputedStyle(document.body).getPropertyValue("--accent").trim() || "#00ff88";
  [["dice1", "dice-canvas-1"], ["dice2", "dice-canvas-2"]].forEach(([key, id]) => {
    const c = $(id); if (!c) return;
    const ctx = c.getContext("2d"); if (ctx) drawDiceFace(ctx, 32, 32, 26, state?.[key] || 1, accent);
  });
}
async function animateDice(token) {
  const accent = getComputedStyle(document.body).getPropertyValue("--accent").trim() || "#00ff88";
  const c1 = $("dice-canvas-1"), c2 = $("dice-canvas-2");
  if (!c1 || !c2) { await wait(300, token); return; }
  const ctx1 = c1.getContext("2d"), ctx2 = c2.getContext("2d");
  c1.classList.add("rolling"); c2.classList.add("rolling");
  for (let f = 0; f < 14; f++) {
    assertSession(token);
    drawDiceFace(ctx1, 32, 32, 26, Math.floor(Math.random() * 6) + 1, accent);
    drawDiceFace(ctx2, 32, 32, 26, Math.floor(Math.random() * 6) + 1, accent);
    if (f % 4 === 0) playSound("dice");
    await wait(50, token);
  }
  c1.classList.remove("rolling"); c2.classList.remove("rolling");
  drawDiceFace(ctx1, 32, 32, 26, state.dice1, accent);
  drawDiceFace(ctx2, 32, 32, 26, state.dice2, accent);
  playSound("roll"); await wait(180, token);
}
async function movePlayer(token, player, steps) {
  for (let s = 0; s < steps; s++) {
    assertSession(token);
    player.pos = (player.pos + 1) % BOARD_SIZE;
    if (player.pos === 0) { player.money += 200; addLog(`🚀 ${player.name} прошёл старт: +$200.`); playSound("success"); }
    updateUI(); await wait(110, token);
  }
  addLog(`📍 ${player.name} → ${BOARD_DATA[player.pos].name}`);
  await wait(150, token);
}
async function playTurn(asAI = false) {
  if (!state || state.gameOver || state.phase !== "ready" || modalResolve) return;
  const p = currentPlayer();
  if (!p || p.bankrupt || p.isAI !== asAI) return;
  clearTimeout(aiTimer); aiTimer = null;
  const token = sessionId;
  state.phase = "rolling";
  state.dice1 = Math.floor(Math.random() * 6) + 1;
  state.dice2 = Math.floor(Math.random() * 6) + 1;
  state.diceSum = state.dice1 + state.dice2;
  updateControls();
  try {
    await animateDice(token);
    addLog(`[T${state.turnNumber}] ${p.name}: 🎲${state.dice1}+${state.dice2}=${state.diceSum}.`);
    state.phase = "moving"; await movePlayer(token, p, state.diceSum);
    state.phase = "resolving"; await handleCell(token, p, p.pos);
    assertSession(token);
    if (!await settleDebts(token)) return;
    assertSession(token);
    if (p.isAI) await maybeAITrade(token);
    finishTurn();
  } catch (e) { reportError(e); }
}
function scheduleAI(delay = 700) {
  clearTimeout(aiTimer); aiTimer = null;
  if (!state || state.gameOver || state.phase !== "ready" || !currentPlayer()?.isAI) return;
  const token = sessionId;
  aiTimer = setTimeout(() => {
    aiTimer = null;
    if (token !== sessionId || !state || state.gameOver || state.phase !== "ready" || !currentPlayer()?.isAI) return;
    if (modalResolve) { scheduleAI(300); return; }
    void playTurn(true);
  }, delay);
}

async function handleCompany(token, player, ci, cell) {
  const ownerId = getCellOwnerId(ci);
  if (ownerId === null) {
    if (player.isAI) {
      if (player.money >= cell.price + 200) {
        buyCompany(player, ci, cell.price); playSound("buy"); addLog(`💼 ${player.name} купил ${cell.name}.`);
        await announceMonopoly(token, player, cell.group);
      } else { addLog(`🔨 ${cell.name} → аукцион (бот отказался).`); await runAuction(token, player, ci, cell); }
      return;
    }
    await showPurchaseDialog(token, player, ci, cell); return;
  }
  if (ownerId === player.id) {
    if (state.mortgagedCells[ci]) {
      const cost = Math.floor(cell.price * 0.6);
      if (player.isAI) { if (player.money >= cost + 200) { player.money -= cost; delete state.mortgagedCells[ci]; addLog(`🏦 ${player.name} выкупил ${cell.name}.`); } return; }
      const choice = await gameDialog(token, "🏦 ВЫКУП",
        `<div class="modal-info">${escapeHTML(cell.name)}<br>Выкуп: $${cost}<br>Баланс: $${player.money}</div>`,
        [{ label: `[ ВЫКУПИТЬ ] $${cost}`, value: "buyback", kind: "primary", disabled: player.money < cost }, { label: "[ ПРОПУСТИТЬ ]", value: "skip" }]);
      if (choice === "buyback") { player.money -= cost; delete state.mortgagedCells[ci]; playSound("money"); addLog(`🏦 ${player.name} выкупил ${cell.name}.`); }
      return;
    }
    const b = state.buildings[ci] || { houses: 0, hotels: 0 };
    if (checkMonopoly(player.id, cell.group) && !b.hotels) { await showBuildDialog(token, player, ci, cell, b); }
    else addLog(`🏠 ${player.name} на своей компании ${cell.name}.`);
    return;
  }
  const owner = getPlayer(ownerId), rent = getRent(ci);
  if (!owner || owner.bankrupt || rent === 0) { addLog(`🛡 ${cell.name}: аренда не взимается.`); return; }
  let payment = rent;
  if (!player.isAI) {
    const choice = await gameDialog(token, "🚨 ЧУЖАЯ КОМПАНИЯ",
      `<div class="modal-info">${escapeHTML(cell.name)}<br>Владелец: ${escapeHTML(owner.name)}<br>Аренда: $${rent}<br><br>Пентест: верно — $${Math.floor(rent / 2)}, неверно — $${rent * 2}.<br>Отмена вопроса — обычная аренда.</div>`,
      [{ label: "[ ПЕНТЕСТ ]", value: "pentest", kind: "primary" }, { label: `[ ЗАПЛАТИТЬ ] $${rent}`, value: "pay" }]);
    if (choice === "pentest") {
      const result = await askQuestion(token, cell);
      if (result && result.correct === true) { payment = Math.floor(rent / 2); playSound("success"); }
      else if (result && result.correct === false) {
        payment = rent * 2; playSound("error");
        await gameDialog(token, "✗ ПЕНТЕСТ НЕ ПРОЙДЕН", `<div class="modal-info">Аренда: $${payment}<br>Правильный ответ: ${escapeHTML(correctAnswer(result.question))}</div>`);
      }
    }
  }
  player.money -= payment; owner.money += payment;
  addLog(`💸 ${player.name} → ${owner.name}: $${payment} за ${cell.name}.`);
}
async function showPurchaseDialog(token, player, ci, cell) {
  const penalty = Math.floor(cell.price * 1.5);
  const choice = await gameDialog(token, "💼 СВОБОДНАЯ КОМПАНИЯ",
    `<div class="modal-color-bar" style="background:${cell.color}"></div>
     <div class="modal-info">${escapeHTML(cell.name)} ${difficultyBadge(cell.difficulty || 1)} <span style="color:${cell.color}">■ ${escapeHTML(cell.group)}</span><br>Цена: $${cell.price}<br>Базовая аренда: $${cell.rent}<br>Баланс: $${player.money}</div>
     <div class="modal-warning">Викторина: верно — бесплатно. Неверно — покупка за $${penalty}.</div>`,
    [
      { label: `[ КУПИТЬ ] $${cell.price}`, value: "buy", kind: "primary", disabled: player.money < cell.price },
      { label: "[ ВИКТОРИНА ]", value: "quiz", kind: "primary" },
      { label: "[ 🔨 АУКЦИОН ]", value: "auction", kind: "primary" },
      { label: "[ ПРОПУСТИТЬ ]", value: "skip" }
    ]);
  if (choice === "buy") { buyCompany(player, ci, cell.price); playSound("buy"); addLog(`💼 ${player.name} купил ${cell.name} за $${cell.price}.`); await announceMonopoly(token, player, cell.group); return; }
  if (choice === "auction") { await runAuction(token, player, ci, cell); return; }
  if (choice !== "quiz") { addLog(`⏭ ${player.name} пропустил ${cell.name}.`); return; }
  const result = await askQuestion(token, cell);
  if (!result) { addLog(`⏭ ${player.name} отменил викторину.`); return; }
  state.stats.questionsAsked++;
  if (result.correct) state.stats.questionsCorrect++;
  const cost = result.correct ? 0 : penalty;
  buyCompany(player, ci, cost);
  playSound(result.correct ? "success" : "error");
  addLog(result.correct ? `🎉 ${player.name} получил ${cell.name} бесплатно.` : `❌ ${player.name} получил ${cell.name} за $${cost}.`);
  updateUI();
  await gameDialog(token, result.correct ? "✓ ВЕРНО!" : "✗ ОШИБКА",
    `<div class="modal-info">${escapeHTML(cell.name)} теперь принадлежит тебе.<br>Стоимость: $${cost}.${result.correct ? "" : `<br>Правильный ответ: ${escapeHTML(correctAnswer(result.question))}`}</div>`);
  await announceMonopoly(token, player, cell.group);
}
async function showBuildDialog(token, player, ci, cell, building) {
  const hotel = building.houses === 1, cost = hotel ? DATACENTER_COST : SERVER_COST;
  const bName = hotel ? currentTheme.buildingLevel2.name : currentTheme.buildingLevel1.name;
  const bEmoji = hotel ? currentTheme.buildingLevel2.emoji : currentTheme.buildingLevel1.emoji;
  if (player.isAI) {
    const reserve = hotel ? 300 : 200;
    if (player.money >= cost + reserve) { player.money -= cost; state.buildings[ci] = { houses: 1, hotels: hotel ? 1 : 0 }; addLog(`${bEmoji} ${player.name}: ${cell.name}.`); }
    return;
  }
  const choice = await gameDialog(token, "🏗 РАЗВИТИЕ",
    `<div class="modal-info">${escapeHTML(cell.name)}<br>Текущая аренда: $${getRent(ci)}<br>Баланс: $${player.money}<br><br>${bName} стоит $${cost}.<br>Новая аренда: $${cell.rent * (hotel ? 4 : 3)}.</div>`,
    [{ label: `${bEmoji} [ ПОСТРОИТЬ ${bName.toUpperCase()} ] $${cost}`, value: "build", kind: "primary", disabled: player.money < cost }, { label: "[ ПРОПУСТИТЬ ]", value: "skip" }]);
  if (choice === "build") { player.money -= cost; state.buildings[ci] = { houses: 1, hotels: hotel ? 1 : 0 }; playSound("buy"); addLog(`${bEmoji} ${player.name} построил ${bName.toLowerCase()} на ${cell.name}.`); }
}

async function runAuction(token, initiator, ci, cell) {
  const bidders = state.players.filter(p => !p.bankrupt && p.money >= 50 && p.id !== initiator.id);
  if (!bidders.length) { addLog(`🔨 Аукцион ${cell.name}: нет участников.`); return; }
  addLog(`🔨 Аукцион: ${cell.name} (старт $${Math.floor(cell.price * 0.5)}).`);
  playSound("auction");
  const bids = {}; const minBid = Math.max(50, Math.floor(cell.price * 0.5));
  for (const bidder of bidders) {
    const maxBid = Math.min(bidder.money, cell.price * 2);
    if (bidder.isAI) {
      const interest = evaluateAIBid(bidder, cell);
      if (interest > 0) { const bid = Math.min(maxBid, Math.max(minBid, Math.floor(interest))); bids[bidder.id] = bid; addLog(`🤖 ${bidder.name} ставит $${bid}.`); }
    } else {
      const bid = await gameDialog(token, "🔨 АУКЦИОН",
        `<div class="modal-info">Компания: ${escapeHTML(cell.name)} <span style="color:${cell.color}">■ ${escapeHTML(cell.group)}</span><br>Цена: $${cell.price}<br>Аренда: $${cell.rent}<br>Баланс: $${bidder.money}<br><br>Ставка (мин $${minBid}, макс $${maxBid}):<input type="number" id="bid-input" min="${minBid}" max="${maxBid}" value="${minBid}" class="bid-input"></div>`,
        [{ label: "[ СТАВКА ]", kind: "primary", value: () => { const v = parseInt($("bid-input").value, 10); if (isNaN(v) || v < minBid || v > maxBid) return undefined; return v; } }, { label: "[ ПАС ]", value: 0 }]);
      if (bid > 0) { bids[bidder.id] = bid; addLog(`💵 ${bidder.name} ставит $${bid}.`); }
    }
  }
  if (!initiator.isAI && initiator.money >= minBid) {
    const maxBid = Math.min(initiator.money, cell.price * 2);
    const bid = await gameDialog(token, "🔨 АУКЦИОН (ты инициатор)",
      `<div class="modal-info">Компания: ${escapeHTML(cell.name)}<br>Баланс: $${initiator.money}<br>Ставка (мин $${minBid}, макс $${maxBid}):<input type="number" id="bid-input" min="${minBid}" max="${maxBid}" value="${minBid}" class="bid-input"></div>`,
      [{ label: "[ СТАВКА ]", kind: "primary", value: () => { const v = parseInt($("bid-input").value, 10); if (isNaN(v) || v < minBid || v > maxBid) return undefined; return v; } }, { label: "[ ПАС ]", value: 0 }]);
    if (bid > 0) { bids[initiator.id] = bid; addLog(`💵 ${initiator.name} ставит $${bid}.`); }
  }
  const entries = Object.entries(bids).map(([id, v]) => ({ id: Number(id), v }));
  if (!entries.length) { addLog(`🔨 Аукцион: никто не поставил.`); return; }
  entries.sort((a, b) => b.v - a.v);
  const winner = getPlayer(entries[0].id); const price = entries[0].v;
  if (price > winner.money) { addLog(`🔨 Аукцион: победитель не может заплатить.`); return; }
  buyCompany(winner, ci, price);
  playSound("success"); addLog(`🔨 ${winner.name} выиграл аукцион на ${cell.name} за $${price}.`);
  await gameDialog(token, "🔨 ПОБЕДИТЕЛЬ АУКЦИОНА", `<div class="modal-info">Компания: ${escapeHTML(cell.name)}<br>Победитель: ${escapeHTML(winner.name)}<br>Цена: $${price}</div>`);
  await announceMonopoly(token, winner, cell.group);
}
function evaluateAIBid(bidder, cell) {
  const ownsInGroup = bidder.companies.filter(ci => BOARD_DATA[ci].group === cell.group).length;
  const need = GROUP_COUNTS[cell.group] - ownsInGroup;
  let value = cell.price;
  if (need === 1) value *= 1.8; else if (need === 2) value *= 1.3;
  if (bidder.money > 1000) value *= 1.2;
  return Math.floor(value);
}

async function openTradeDialog(initiatorId) {
  if (!state || state.phase !== "ready" || state.gameOver) return;
  const initiator = getPlayer(initiatorId);
  if (!initiator || initiator.isAI || initiator.bankrupt) return;
  const token = sessionId;
  state.phase = "trading"; updateControls();
  try {
    const partners = state.players.filter(p => p.id !== initiatorId && !p.bankrupt);
    if (!partners.length) { state.phase = "ready"; updateUI(); return; }
    const partnerBtns = partners.map(p => ({ label: `🤝 ${p.name}${p.isAI ? " [AI]" : ""}`, value: p.id, kind: "primary" }));
    partnerBtns.push({ label: "[ ОТМЕНА ]", value: null });
    const partnerId = await gameDialog(token, "🤝 ОБМЕН — выбери партнёра", `<div class="modal-info">С кем хочешь обменяться?</div>`, partnerBtns);
    if (partnerId === null) { state.phase = "ready"; updateUI(); return; }
    const partner = getPlayer(partnerId);
    if (!partner) { state.phase = "ready"; updateUI(); return; }
    const myAssets = initiator.companies.map(ci => BOARD_DATA[ci]);
    const theirAssets = partner.companies.map(ci => BOARD_DATA[ci]);
    const myHTML = myAssets.map(c => `<label><input type="checkbox" name="my-asset" value="${escapeHTML(c.name)}">${escapeHTML(c.name)} ($${c.price})</label>`).join("");
    const theirHTML = theirAssets.map(c => `<label><input type="checkbox" name="their-asset" value="${escapeHTML(c.name)}">${escapeHTML(c.name)} ($${c.price})</label>`).join("");
    const _tr = { my: new Set(), their: new Set(), money: 0 };
    const _h = e => { const el = e.target; if (!el || !el.name && el.id !== "trade-money") return;
      if (el.id === "trade-money") _tr.money = parseInt(el.value, 10) || 0;
      else { const set = el.name === "my-asset" ? _tr.my : _tr.their; if (el.checked) set.add(el.value); else set.delete(el.value); } };
    document.addEventListener("input", _h, true); document.addEventListener("change", _h, true);
    let result;
    try { result = await gameDialog(token, "🤝 ОБМЕН",
      `<div class="modal-info">Партнёр: ${escapeHTML(partner.name)}<br><br>
        <div class="trade-columns">
          <div class="trade-col"><strong>Ты отдаёшь:</strong>${myAssets.length ? myHTML : "нет компаний"}</div>
          <div class="trade-col"><strong>Ты получаешь:</strong>${theirAssets.length ? theirHTML : "нет компаний"}</div>
        </div>
        <div class="trade-money"><label>Доплата:</label><input type="number" id="trade-money" value="0" min="-${initiator.money}" max="${partner.money}" class="trade-money-input"></div>
      </div>`,
      [{ label: "[ ПРЕДЛОЖИТЬ ]", value: "offer", kind: "primary" }, { label: "[ ОТМЕНА ]", value: null }]); } finally { document.removeEventListener("input", _h, true); document.removeEventListener("change", _h, true); }
    if (result !== "offer") { state.phase = "ready"; updateUI(); return; }
    const myCompanies = [..._tr.my];
    const theirCompanies = [..._tr.their];
    const tradeMoney = Math.max(-partner.money, Math.min(initiator.money, _tr.money));
    if (!myCompanies.length && !theirCompanies.length && tradeMoney === 0) { state.phase = "ready"; updateUI(); return; }
    await proposeTrade(token, initiator, partner, myCompanies, theirCompanies, tradeMoney);
    state.phase = "ready"; updateUI();
  } catch (e) { reportError(e); state.phase = "ready"; updateUI(); }
}
async function proposeTrade(token, initiator, partner, myCompanies, theirCompanies, money) {
  const myIdxs = myCompanies.map(name => initiator.companies.find(ci => BOARD_DATA[ci].name === name)).filter(x => x !== undefined);
  const theirIdxs = theirCompanies.map(name => partner.companies.find(ci => BOARD_DATA[ci].name === name)).filter(x => x !== undefined);
  if (money > initiator.money) { await gameDialog(token, "Ошибка", "Недостаточно денег."); return; }
  if (money < 0 && Math.abs(money) > partner.money) { await gameDialog(token, "Ошибка", "У партнёра недостаточно денег."); return; }
  if (partner.isAI) {
    const accepted = evaluateAITrade(partner, initiator, myIdxs, theirIdxs, money);
    if (accepted) {
      executeTrade(initiator, partner, myIdxs, theirIdxs, money);
      addLog(`🤝 ${partner.name} принял обмен от ${initiator.name}.`);
      playSound("trade");
      await gameDialog(token, "✓ ОБМЕН ПРИНЯТ", `<div class="modal-info">${escapeHTML(partner.name)} принял сделку.</div>`);
    } else {
      addLog(`🤝 ${partner.name} отклонил обмен.`);
      await gameDialog(token, "✗ ОБМЕН ОТКЛОНЁН", `<div class="modal-info">${escapeHTML(partner.name)} отказал.</div>`);
    }
    return;
  }
  const myList = myIdxs.map(ci => BOARD_DATA[ci].name).join(", ") || "—";
  const theirList = theirIdxs.map(ci => BOARD_DATA[ci].name).join(", ") || "—";
  const moneyStr = money > 0 ? `+$${money}` : money < 0 ? `−$${Math.abs(money)}` : "$0";
  const choice = await gameDialog(token, "🤝 ПРЕДЛОЖЕНИЕ ОБМЕНА",
    `<div class="modal-info">От: ${escapeHTML(initiator.name)}<br><br>Ты получаешь: ${escapeHTML(myList)}<br>Ты отдаёшь: ${escapeHTML(theirList)}<br>Доплата: ${moneyStr}</div>`,
    [{ label: "[ ПРИНЯТЬ ]", value: "accept", kind: "primary" }, { label: "[ ОТКЛОНИТЬ ]", value: "reject" }]);
  if (choice === "accept") {
    executeTrade(initiator, partner, myIdxs, theirIdxs, money);
    addLog(`🤝 ${partner.name} принял обмен от ${initiator.name}.`);
    playSound("trade");
  } else {
    addLog(`🤝 ${partner.name} отклонил обмен.`);
  }
}
function executeTrade(a, b, aGives, bGives, money) {
  for (const ci of aGives) { const idx = a.companies.indexOf(ci); if (idx >= 0) a.companies.splice(idx, 1); b.companies.push(ci); state.owners[ci] = b.id; delete state.mortgagedCells[ci]; delete state.buildings[ci]; }
  for (const ci of bGives) { const idx = b.companies.indexOf(ci); if (idx >= 0) b.companies.splice(idx, 1); a.companies.push(ci); state.owners[ci] = a.id; delete state.mortgagedCells[ci]; delete state.buildings[ci]; }
  if (money > 0) { a.money -= money; b.money += money; }
  else if (money < 0) { b.money -= Math.abs(money); a.money += Math.abs(money); }
  updateUI(); saveGame(true);
}
function evaluateAITrade(ai, initiator, aiGives, aiReceives, money) {
  let score = 0;
  const aiGivesValue = aiGives.reduce((s, ci) => s + BOARD_DATA[ci].price, 0);
  const aiReceivesValue = aiReceives.reduce((s, ci) => s + BOARD_DATA[ci].price, 0);
  score += aiGivesValue - aiReceivesValue;
  score -= money;
  if (money < 0) score += Math.abs(money);
  for (const ci of aiGives) {
    const group = BOARD_DATA[ci].group;
    const after = ai.companies.filter(c => c !== ci && BOARD_DATA[c].group === group).length;
    if (after === GROUP_COUNTS[group]) score += 500;
  }
  for (const ci of aiReceives) {
    const group = BOARD_DATA[ci].group;
    const after = ai.companies.filter(c => BOARD_DATA[c].group === group).length + 1;
    if (after === GROUP_COUNTS[group]) score -= 500;
  }
  return score < 0;
}
async function maybeAITrade(token) {
  if (Math.random() > 0.3) return;
  const ai = currentPlayer();
  if (!ai || !ai.isAI || ai.bankrupt) return;
  for (const group of GROUPS) {
    const aiInGroup = ai.companies.filter(ci => BOARD_DATA[ci].group === group);
    if (aiInGroup.length === GROUP_COUNTS[group] - 1) {
      const missingCell = BOARD_DATA.findIndex((c, i) => c.group === group && !ai.companies.includes(i) && c.type === "company");
      if (missingCell === -1) continue;
      const ownerId = getCellOwnerId(missingCell);
      if (ownerId === null || ownerId === ai.id) continue;
      const owner = getPlayer(ownerId);
      if (!owner || owner.bankrupt || owner.isAI) continue;
      const offer = Math.floor(BOARD_DATA[missingCell].price * 1.5);
      if (ai.money < offer) continue;
      const choice = await gameDialog(token, "🤝 ПРЕДЛОЖЕНИЕ ОТ БОТА",
        `<div class="modal-info">${escapeHTML(ai.name)} хочет купить ${escapeHTML(BOARD_DATA[missingCell].name)} за $${offer}.</div>`,
        [{ label: "[ ПРОДАТЬ ]", value: "accept", kind: "primary" }, { label: "[ ОТКАЗАТЬ ]", value: "reject" }]);
      if (choice === "accept") {
        executeTrade(owner, ai, [missingCell], [], -offer);
        addLog(`🤝 ${owner.name} продал ${BOARD_DATA[missingCell].name} за $${offer}.`);
        playSound("trade");
      }
      return;
    }
  }
}

async function moneyEvent(token, player, title, amount, description) {
  player.money += amount; playSound(amount >= 0 ? "success" : "error");
  addLog(`${title}: ${player.name} ${amount >= 0 ? "+" : "−"}$${Math.abs(amount)}.`);
  await gameNotice(token, player, title, `<div class="modal-info">${escapeHTML(description)}<br><br>Баланс: $${player.money}.</div>`);
}
async function handleVPN(token, player) {
  const free = BOARD_DATA.map((c, ci) => ci).filter(ci => BOARD_DATA[ci].type === "company" && getCellOwnerId(ci) === null);
  if (!free.length) { addLog("🌐 Свободных компаний нет."); return; }
  const target = randomItem(free); player.pos = target;
  addLog(`🌐 ${player.name} → ${BOARD_DATA[target].name}.`);
  await gameNotice(token, player, "🌐 VPN", `<div class="modal-info">Телепорт на ${escapeHTML(BOARD_DATA[target].name)}.</div>`);
  assertSession(token);
  await handleCompany(token, player, target, BOARD_DATA[target]);
}
async function handleDDoS(token, player) {
  const targets = activePlayers().filter(x => x.id !== player.id).flatMap(x => x.companies);
  if (!targets.length) { addLog("⚔️ DDoS: нет целей."); return; }
  const target = randomItem(targets); state.blockedCells[target] = state.turnNumber + 3;
  addLog(`⚔️ ${BOARD_DATA[target].name}: блокировка аренды.`);
  await gameNotice(token, player, "⚔️ DDoS", `<div class="modal-info">${escapeHTML(BOARD_DATA[target].name)} не приносит аренду 2 хода.</div>`);
}
async function handleCell(token, player, ci) {
  assertSession(token);
  const cell = BOARD_DATA[ci]; if (!cell) throw new Error(`Не найдена клетка ${ci}.`);
  switch (cell.type) {
    case "company": await handleCompany(token, player, ci, cell); break;
    case "chance": { const ev = randomItem(currentTheme.chance); await moneyEvent(token, player, "🎴 ШАНС", ev[1], ev[0]); break; }
    case "treasury": { const ev = randomItem(currentTheme.treasury); await moneyEvent(token, player, "🎴 КАЗНА", ev[1], ev[0]); break; }
    case "bug": case "earthquake": case "calc_error": case "cataclysm": case "text_error": case "experiment_fail": case "mutation":
      player.pos = (player.pos - 3 + BOARD_SIZE) % BOARD_SIZE;
      await moneyEvent(token, player, cell.name, -100, `Потеря $100 и откат на три клетки.`); break;
    case "tax": await moneyEvent(token, player, "🧾 НАЛОГ", -150, "Уплата налога: $150."); break;
    case "hackathon": case "tournament": case "olympiad": case "discovery": case "award": case "chronicle":
      await moneyEvent(token, player, cell.name, 200, "Награда за победу: $200."); break;
    case "sandbox": case "island": case "compass": case "archive": case "dictionary": case "herbarium": case "lab": case "library": case "gallery":
      await moneyEvent(token, player, cell.name, -100, "Расходы: $100."); break;
    case "vpn": case "visa": case "pen": case "ruler": case "microscope": case "telescope": case "battery": case "scroll": case "quill": case "petri": case "abacus":
      await handleVPN(token, player); break;
    case "ddos": case "sanctions": case "war": case "math_error": case "revolution": case "manifest":
      await handleDDoS(token, player); break;
    case "opensource": case "carnival":
      player.money += 150; activePlayers().forEach(x => { if (x.id !== player.id) x.money += 50; });
      playSound("success"); addLog(`${cell.name}: ${player.name} +$150, остальным +$50.`);
      await gameNotice(token, player, cell.name, `<div class="modal-info">Тебе $150.<br>Остальным по $50.</div>`); break;
    default: break;
  }
}

function eliminatePlayer(player) {
  for (const ci of player.companies) { delete state.owners[ci]; delete state.mortgagedCells[ci]; delete state.buildings[ci]; delete state.blockedCells[ci]; }
  player.companies = []; player.money = 0; player.bankrupt = true;
  addLog(`💀 ${player.name} обанкротился.`); playSound("error");
}
async function settleDebts(token) {
  for (const player of state.players) {
    if (player.bankrupt || player.money >= 0) continue;
    while (player.money < 0) {
      assertSession(token);
      const available = player.companies.filter(ci => !state.mortgagedCells[ci]);
      const possible = available.reduce((t, ci) => t + Math.floor(BOARD_DATA[ci].price * 0.5), 0);
      if (player.money + possible < 0) {
        eliminatePlayer(player); updateUI();
        if (!player.isAI) await gameDialog(token, "💀 БАНКРОТСТВО", `<div class="modal-info">Залога не хватает.<br>${escapeHTML(player.name)} выбывает.</div>`);
        break;
      }
      if (player.isAI) { const t = [...available].sort((a, b) => BOARD_DATA[a].price - BOARD_DATA[b].price)[0]; mortgageCompany(player, t); continue; }
      const choice = await gameDialog(token, "💳 ПОКРЫТЬ ДОЛГ",
        `<div class="modal-info">${escapeHTML(player.name)}<br>Баланс: $${player.money}<br><br>Выбери компанию для залога.</div>`,
        available.map(ci => ({ label: `[ ЗАЛОЖИТЬ ] ${BOARD_DATA[ci].name} +$${Math.floor(BOARD_DATA[ci].price * 0.5)}`, value: ci, kind: "primary" })));
      if (Number.isInteger(choice)) { mortgageCompany(player, choice); updateUI(); }
    }
  }
  if (activePlayers().length <= 1) { await endGame(token); return false; }
  return true;
}

function finishTurn() {
  if (!state || state.gameOver) return;
  state.players.forEach(p => { const h = state.balanceHistory[p.id] || []; h.push(p.money); if (h.length > 30) h.shift(); state.balanceHistory[p.id] = h; });
  let next = state.currentPlayerIdx;
  do { next = (next + 1) % state.players.length; } while (state.players[next].bankrupt);
  state.currentPlayerIdx = next; state.turnNumber++; state.phase = "ready";
  for (const ci of Object.keys(state.blockedCells)) if (state.blockedCells[ci] <= state.turnNumber) delete state.blockedCells[ci];
  updateUI(); saveGame(true); scheduleAI();
}
async function endGame(token) {
  state.gameOver = true; state.phase = "finished";
  clearTimeout(aiTimer); aiTimer = null;
  try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
  const winner = activePlayers()[0];
  updateUI(); playSound("win"); launchConfetti();
  const results = state.players.map(p => `${escapeHTML(p.name)}: ${p.bankrupt ? "банкрот" : `$${p.money}, компаний: ${p.companies.length}`}`).join("<br>");
  const quizStats = `<br><br>📊 Вопросов: ${state.stats.questionsAsked} | ✓ Верных: ${state.stats.questionsCorrect}`;
  const choice = await gameDialog(token, "🏆 ИГРА ОКОНЧЕНА",
    `<div class="modal-info">${winner ? `Победитель: ${escapeHTML(winner.name)}` : "Все выбыли."}<br><br>${results}${quizStats}</div>`,
    [{ label: "[ НОВАЯ ИГРА ]", value: "restart", kind: "primary" }, { label: "[ В МЕНЮ ]", value: "menu" }]);
  if (choice === "restart") restartGame(); else backToMenu();
}

function showStats() {
  if (!state || state.phase !== "ready") return;
  const rows = state.players.map(p => {
    const monos = GROUPS.filter(g => checkMonopoly(p.id, g)).length;
    const mortg = p.companies.filter(ci => state.mortgagedCells[ci]).length;
    return `<tr><td style="color:${p.color}">${escapeHTML(p.name)} ${p.bankrupt ? "✗" : ""}</td><td>$${p.money}</td><td>${p.companies.length}</td><td>${mortg}</td><td>${monos}</td></tr>`;
  }).join("");
  openDialog("📊 СТАТИСТИКА",
    `<canvas id="stats-canvas" class="stats-chart" width="500" height="150"></canvas>
     <div class="stats-wrap"><table class="stats-table"><thead><tr><th>Игрок</th><th>Баланс</th><th>Комп.</th><th>Залог</th><th>Моноп.</th></tr></thead><tbody>${rows}</tbody></table></div>
     <div class="quiz-stat-line">📊 Вопросов: <strong>${state.stats.questionsAsked}</strong> | ✓ Верных: <strong>${state.stats.questionsCorrect}</strong></div>
     <div class="modal-buttons" style="margin-top:8px"><button type="button" class="btn-primary" onclick="closeModal();openTradeDialog(${state.currentPlayerIdx});">🤝 ПРЕДЛОЖИТЬ ОБМЕН</button></div>`);
  drawStatsChart();
}
function drawStatsChart() {
  const c = $("stats-canvas"); if (!c || !state) return;
  const ctx = c.getContext("2d"); if (!ctx) return;
  const W = c.width, H = c.height;
  const left = 60, right = W - 12, top = 12, bottom = H - 22;
  let min = 0, max = 1500;
  Object.values(state.balanceHistory).forEach(h => h.forEach(v => { min = Math.min(min, v); max = Math.max(max, v); }));
  const range = max - min || 1;
  ctx.clearRect(0, 0, W, H);
  ctx.font = "10px Consolas, monospace";
  for (let i = 0; i <= 4; i++) {
    const y = top + (bottom - top) * i / 4;
    const v = Math.round(max - range * i / 4);
    ctx.strokeStyle = "#21262d"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(right, y); ctx.stroke();
    ctx.fillStyle = "#8b949e"; ctx.fillText(`$${v}`, 3, y + 3);
  }
  const maxLen = Math.max(2, ...state.players.map(p => (state.balanceHistory[p.id] || []).length));
  state.players.forEach(p => {
    const h = state.balanceHistory[p.id] || []; if (!h.length) return;
    ctx.strokeStyle = p.color; ctx.lineWidth = 2; ctx.beginPath();
    h.forEach((v, i) => {
      const x = left + (right - left) * i / (maxLen - 1);
      const y = top + (bottom - top) * (1 - (v - min) / range);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
  });
  ctx.fillStyle = "#8b949e"; ctx.fillText("История баланса", left, H - 5);
}

function refreshLoadButton() {
  try { $("load-btn").disabled = !localStorage.getItem(SAVE_KEY); }
  catch (e) { $("load-btn").disabled = true; $("menu-status").textContent = "Хранилище недоступно."; }
}
function saveGame(silent = false) {
  if (!state || state.gameOver || state.phase !== "ready") return false;
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    refreshLoadButton();
    if (!silent) { playSound("buy"); openDialog("💾 СОХРАНЕНО", `<div class="modal-info">Позиция сохранена.</div>`); }
    return true;
  } catch (e) {
    console.warn("Ошибка сохранения:", e);
    if (!silent) openDialog("Сохранение недоступно", `<div class="modal-info">Браузер не разрешил запись.</div>`);
    return false;
  }
}
function validateSave(data) {
  const isObj = v => v !== null && typeof v === "object" && !Array.isArray(v);
  if (!isObj(data) || data.version !== SAVE_VERSION) throw new Error("Сохранение от другой версии.");
  const theme = THEMES[data.themeId]; if (!theme) throw new Error("Неизвестная тема.");
  initThemeData(theme);
  if (data.boardSize !== BOARD_SIZE) throw new Error("Размер поля не совпадает.");
  if (!Array.isArray(data.players) || data.players.length < 2 || data.players.length > 4 ||
      !Number.isInteger(data.currentPlayerIdx) || data.currentPlayerIdx < 0 || data.currentPlayerIdx >= data.players.length ||
      !Number.isInteger(data.turnNumber) || data.turnNumber < 1 || data.phase !== "ready" || data.gameOver !== false) {
    throw new Error("Повреждены данные сохранения.");
  }
  for (const k of ["owners", "mortgagedCells", "buildings", "blockedCells", "balanceHistory"]) if (!isObj(data[k])) throw new Error(`Повреждён раздел: ${k}.`);
  const owners = {}, used = new Set();
  data.players.forEach((p, i) => {
    if (!isObj(p) || p.id !== i || !Number.isFinite(p.money) || p.money < 0 || !Number.isInteger(p.pos) || p.pos < 0 || p.pos >= BOARD_SIZE || !Array.isArray(p.companies) || typeof p.bankrupt !== "boolean" || typeof p.isAI !== "boolean") throw new Error("Повреждены данные игрока.");
    p.name = TOKEN_NAMES[i]; p.color = PLAYER_COLORS[i];
    for (const ci of p.companies) {
      if (!Number.isInteger(ci) || BOARD_DATA[ci]?.type !== "company" || used.has(ci)) throw new Error("Повреждён список компаний.");
      used.add(ci); owners[ci] = p.id;
    }
    const h = data.balanceHistory[p.id];
    data.balanceHistory[p.id] = Array.isArray(h) && h.every(Number.isFinite) ? h.slice(-30) : [p.money];
  });
  data.owners = owners;
  const m = {}, b = {}, bl = {};
  for (const ci of used) {
    if (data.mortgagedCells[ci]) m[ci] = true;
    const bd = data.buildings[ci];
    if (isObj(bd)) { const hotels = bd.hotels === 1 ? 1 : 0; b[ci] = { houses: hotels || bd.houses === 1 ? 1 : 0, hotels }; }
    const ex = data.blockedCells[ci];
    if (Number.isInteger(ex) && ex > data.turnNumber) bl[ci] = ex;
  }
  data.mortgagedCells = m; data.buildings = b; data.blockedCells = bl;
  data.gameLog = Array.isArray(data.gameLog) ? data.gameLog.filter(x => typeof x === "string").slice(-100) : [];
  data.dice1 = Number.isInteger(data.dice1) && data.dice1 >= 1 && data.dice1 <= 6 ? data.dice1 : 1;
  data.dice2 = Number.isInteger(data.dice2) && data.dice2 >= 1 && data.dice2 <= 6 ? data.dice2 : 1;
  data.diceSum = data.dice1 + data.dice2;
  data.usedQuestions = isObj(data.usedQuestions) ? data.usedQuestions : {};
  data.stats = isObj(data.stats) ? data.stats : { questionsAsked: 0, questionsCorrect: 0 };
  if (data.players[data.currentPlayerIdx].bankrupt || data.players.filter(p => !p.bankrupt).length < 2) throw new Error("Нет продолжающейся игры.");
  return data;
}
function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) { openDialog("Нет сохранения", `<div class="modal-info">Сохранённая игра не найдена.</div>`); refreshLoadButton(); return; }
    const restored = validateSave(JSON.parse(raw));
    stopSession(); state = restored; numPlayers = state.players.length;
    state.players.forEach((p, i) => { playerConfigs[i].isAI = p.isAI; });
    showGameScreen(); buildBoard(); addLog("💾 Сохранение загружено.");
    updateUI(); drawInitialDice(); scheduleAI();
  } catch (e) {
    console.error("Ошибка загрузки:", e);
    openDialog("Не удалось загрузить", `<div class="modal-info">${escapeHTML(e instanceof Error ? e.message : String(e))}</div>`);
  }
}

window.openTradeDialog = openTradeDialog;
window.closeModal = closeModal;
function toggleMode() {
  const body = document.body;
  body.dataset.mode = body.dataset.mode === "light" ? "dark" : "light";
  const isLight = body.dataset.mode === "light";
  const menuBtn = $("mode-toggle");
  if (menuBtn) menuBtn.textContent = isLight ? "[ ☀️ Светлая ]" : "[ 🌙 Тёмная ]";
  const gameBtn = $("mode-game-btn");
  if (gameBtn) gameBtn.textContent = isLight ? "☀️" : "🌙";
}
function init() {
  try {
    initMenu();
    $("start-btn").addEventListener("click", startGame);
    $("load-btn").addEventListener("click", loadGame);
    $("help-btn").addEventListener("click", showHelp);
    $("mode-toggle").addEventListener("click", toggleMode);
    $("mode-game-btn").addEventListener("click", toggleMode);
    $("roll-btn").addEventListener("click", () => { void playTurn(false); });
    $("stats-btn").addEventListener("click", showStats);
    $("help-game-btn").addEventListener("click", showHelp);
    $("save-btn").addEventListener("click", () => saveGame(false));
    $("reset-btn").addEventListener("click", () => { if (confirm("Начать новую игру?")) restartGame(); });
    $("menu-btn").addEventListener("click", () => { if (confirm("Вернуться в меню?")) backToMenu(); });
    const tradeBtn = $("trade-btn");
    if (tradeBtn) tradeBtn.addEventListener("click", () => openTradeDialog(state?.currentPlayerIdx));
    $("board").addEventListener("click", e => { const c = e.target.closest("[data-cell]"); if (c) void manageProperty(Number(c.dataset.cell)); });
    const assetHandler = e => { const b = e.target.closest("[data-asset]"); if (b) void manageProperty(Number(b.dataset.asset)); };
    $("left-panel").addEventListener("click", assetHandler);
    $("right-panel").addEventListener("click", assetHandler);
  } catch (e) {
    $("menu-status").textContent = "Ошибка инициализации. Подробности в консоли.";
    reportError(e);
  }
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
else init();
