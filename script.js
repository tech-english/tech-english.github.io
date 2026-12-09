// ============================================================
// ЛОКАЛЬНОЕ ХРАНЕНИЕ (без Firebase)
// ============================================================
let currentUserName = localStorage.getItem('current_user_name') || "Студент";
let currentUserGroup = localStorage.getItem('current_user_group') || "";
let currentUserEmail = localStorage.getItem('te_current_user') || "";

// ============================================================
// ПРЕФИКС ПРОГРЕССА (привязка к пользователю)
// ============================================================
function progressPrefix() {
    return 'u_' + (currentUserEmail || 'guest') + '_';
}
function pGet(key) {
    return localStorage.getItem(progressPrefix() + key);
}
function pSet(key, value) {
    localStorage.setItem(progressPrefix() + key, value);
}
function pRemove(key) {
    localStorage.removeItem(progressPrefix() + key);
}

function isLoggedIn() {
    return !!localStorage.getItem('te_current_user');
}

function renderHeaderUser() {
    const loginLink = document.getElementById('login-link');
    const userInfo = document.getElementById('user-info');
    const userNameDisplay = document.getElementById('user-name-display');
    const userGroupDisplay = document.getElementById('user-group-display');

    if (isLoggedIn()) {
        if (loginLink) loginLink.style.display = 'none';
        if (userInfo) userInfo.style.display = 'flex';
        if (userNameDisplay) userNameDisplay.textContent = currentUserName || 'Студент';
        if (userGroupDisplay) userGroupDisplay.textContent = currentUserGroup ? `Группа: ${currentUserGroup}` : '';
    } else {
        if (loginLink) loginLink.style.display = 'block';
        if (userInfo) userInfo.style.display = 'none';
    }
}

function updateLoginHints() {
    const loggedIn = isLoggedIn();
    const hintUnit = document.getElementById('login-hint-unit');
    const hintFinal = document.getElementById('login-hint-final');
    if (hintUnit) hintUnit.style.display = loggedIn ? 'none' : 'block';
    if (hintFinal) hintFinal.style.display = loggedIn ? 'none' : 'block';
}

function logout() {
    // Удаляем ТОЛЬКО сессию. Прогресс остаётся под префиксом email
    // и вернётся при повторном входе под тем же аккаунтом.
    localStorage.removeItem('te_current_user');
    localStorage.removeItem('current_user_name');
    localStorage.removeItem('current_user_group');
    currentUserName = "Студент";
    currentUserGroup = "";
    currentUserEmail = "";
    window.location.reload();
}

// ============================================================
// ОТКРЫТЬ ВСЕ ЮНИТЫ И ИТОГОВЫЙ ТЕСТ
// ============================================================
const DEV_UNLOCK_ALL = true;

// --- ПЕРЕКЛЮЧЕНИЕ ТЕМЫ ---
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');

const currentTheme = localStorage.getItem('theme');
if (currentTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    updateIcon('dark');
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        if (isDark) {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            updateIcon('light');
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            updateIcon('dark');
        }
    });
}

function updateIcon(theme) {
    if (!themeIcon) return;
    if (theme === 'dark') {
        themeIcon.innerHTML = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';
    } else {
        themeIcon.innerHTML = '<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>';
    }
}

// --- БУРГЕР ---
const burger = document.getElementById('burger');
const navMenu = document.getElementById('nav-menu');
if (burger) {
    burger.addEventListener('click', () => { navMenu.classList.toggle('show'); });
}

// --- НАВИГАЦИЯ ---
function showPage(pageId, btn) {
    document.getElementById('home-page').style.display = 'none';
    document.getElementById('game-page').style.display = 'none';
    document.getElementById('profile-page').style.display = 'none';
    document.getElementById('final-test-page').style.display = 'none';
    const unitPage = document.getElementById('unit-page');
    if (unitPage) unitPage.style.display = 'none';

    document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));

    const targetPage = document.getElementById(pageId + '-page');
    if (targetPage) targetPage.style.display = 'block';

    if (btn) btn.classList.add('active');
    if (navMenu) navMenu.classList.remove('show');
    
    updateLoginHints();

    if (pageId === 'game') showGameIntro();
    if (pageId === 'final-test') {
        initFinalTest();
    }
    if (pageId === 'profile') updateProfile();
}

// --- ПРОФИЛЬ ---
function updateProfile() {
    const nameEl = document.getElementById('profile-name');
    const finalTestEl = document.getElementById('profile-final-test');
    const progressEl = document.getElementById('profile-progress');
    const certBtn = document.getElementById('btn-certificate');
    const avatarEl = document.getElementById('avatar-box');
    const attemptsEl = document.getElementById('profile-attempts');
    const fixesEl = document.getElementById('profile-fixes');
    const lastAttemptEl = document.getElementById('profile-last-attempt');
    const groupEl = document.getElementById('profile-group');
    const logoutBtn = document.getElementById('btn-logout-profile');

    const displayName = currentUserName || "Студент";
    if (nameEl) nameEl.textContent = displayName;
    if (avatarEl) avatarEl.textContent = displayName.charAt(0).toUpperCase();
    if (groupEl) groupEl.textContent = currentUserGroup || '—';
    if (logoutBtn) logoutBtn.style.display = isLoggedIn() ? 'block' : 'none';

    const finalGrade = pGet('final_test_grade');
    const finalGradeNum = parseInt(finalGrade || '0', 10);
    const attempts = pGet('final_test_attempts') || '0';
    const fixes = pGet('final_test_fixes') || '0';
    const savedScore = pGet('final_test_score');
    const savedTotal = pGet('final_test_total') || '20';
    const lastAttempt = pGet('final_test_last_attempt');

    if (finalGradeNum === 5) {
        if (finalTestEl) finalTestEl.textContent = `пройден на 5 (${savedScore || '18'}/${savedTotal})`;
    } else if (finalGrade) {
        if (finalTestEl) finalTestEl.textContent = `не сдан (последняя оценка ${finalGrade})`;
    } else {
        if (finalTestEl) finalTestEl.textContent = "не пройден";
    }

    if (attemptsEl) attemptsEl.textContent = attempts;
    if (fixesEl) fixesEl.textContent = fixes;
    if (lastAttemptEl) {
        lastAttemptEl.textContent = lastAttempt
            ? new Date(lastAttempt).toLocaleDateString('ru-RU')
            : '—';
    }

    const scoreNum = parseInt(savedScore || '0', 10);
    const totalNum = parseInt(savedTotal || '20', 10);
    if (progressEl) {
        progressEl.style.width = totalNum > 0
            ? Math.min(100, Math.round(scoreNum / totalNum * 100)) + '%'
            : '0%';
    }

    if (certBtn) certBtn.style.display = (finalGradeNum === 5) ? 'block' : 'none';
}

// --- СЕРТИФИКАТ ---
function downloadCertificate() {
    const grade = parseInt(pGet('final_test_grade') || '0', 10);
    if (grade !== 5) {
        alert("Сертификат доступен только после сдачи итогового теста на оценку 5.");
        return;
    }

    const name = currentUserName || "Студент";
    const group = currentUserGroup || "—";
    const attempts = pGet('final_test_attempts') || '0';
    const fixes = pGet('final_test_fixes') || '0';
    const date = new Date().toLocaleDateString('ru-RU');

    const score = pGet('final_test_score') || "20";
    const total = pGet('final_test_total') || "20";

    const canvas = document.createElement('canvas');
    canvas.width = 1000;
    canvas.height = 700;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#fdfbf7';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const cell = 24;
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.2)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= canvas.width; x += cell) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
    }
    for (let y = 0; y <= canvas.height; y += cell) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
    }

    const pad = 45;
    ctx.fillStyle = 'rgba(255, 253, 245, 0.95)';
    ctx.fillRect(pad, pad, canvas.width - pad * 2, canvas.height - pad * 2);

    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 3;
    ctx.strokeRect(pad + 10, pad + 10, canvas.width - (pad + 10) * 2, canvas.height - (pad + 10) * 2);

    ctx.strokeStyle = 'rgba(217, 119, 6, 0.5)';
    ctx.lineWidth = 1;
    ctx.strokeRect(pad + 20, pad + 20, canvas.width - (pad + 20) * 2, canvas.height - (pad + 20) * 2);

    const corner = 16;
    const drawCorner = (x, y) => {
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(x, y, corner, corner);
    };
    drawCorner(pad + 10, pad + 10);
    drawCorner(canvas.width - pad - 10 - corner, pad + 10);
    drawCorner(pad + 10, canvas.height - pad - 10 - corner);
    drawCorner(canvas.width - pad - 10 - corner, canvas.height - pad - 10 - corner);

    const logoY = 95;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.font = 'bold 24px Manrope, sans-serif';
    const wTech = ctx.measureText('Tech').width;
    const wEng = ctx.measureText('English').width;
    const wDot = ctx.measureText('.').width;
    const totalLogoWidth = wTech + wEng + wDot;
    const startX = (canvas.width - totalLogoWidth) / 2;

    ctx.textAlign = 'left';
    ctx.fillStyle = '#4a3f35'; ctx.fillText('Tech', startX, logoY);
    ctx.fillStyle = '#f59e0b'; ctx.fillText('English', startX + wTech, logoY);
    ctx.fillStyle = '#ef4444'; ctx.fillText('.', startX + wTech + wEng, logoY);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';

    ctx.fillStyle = '#4a3f35';
    ctx.font = 'bold 54px Manrope, sans-serif';
    ctx.fillText('СЕРТИФИКАТ', canvas.width / 2, 170);

    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2 - 150, 190);
    ctx.lineTo(canvas.width / 2 + 150, 190);
    ctx.stroke();

    ctx.fillStyle = '#9c8e7e';
    ctx.font = '18px Manrope, sans-serif';
    ctx.fillText('подтверждает, что', canvas.width / 2, 230);

    ctx.fillStyle = '#d97706';
    ctx.font = 'italic bold 52px Manrope, sans-serif';
    ctx.fillText(name, canvas.width / 2, 295);

    const nameWidth = ctx.measureText(name).width;
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2 - nameWidth / 2 - 20, 315);
    ctx.lineTo(canvas.width / 2 + nameWidth / 2 + 20, 315);
    ctx.stroke();

    ctx.fillStyle = '#9c8e7e';
    ctx.font = '17px Manrope, sans-serif';
    ctx.fillText(`Группа: ${group}`, canvas.width / 2, 342);

    ctx.fillStyle = '#4a3f35';
    ctx.font = '22px Manrope, sans-serif';
    ctx.fillText('успешно завершил(а) курс', canvas.width / 2, 380);

    ctx.font = 'bold 26px Manrope, sans-serif';
    ctx.fillText('«IT English Trainer»', canvas.width / 2, 418);

    ctx.fillStyle = '#4a3f35';
    ctx.font = '22px Manrope, sans-serif';
    ctx.fillText('и сдал(а) итоговый тест с результатом', canvas.width / 2, 470);

    ctx.fillStyle = '#059669';
    ctx.font = 'bold 44px Manrope, sans-serif';
    ctx.fillText(`${score} из ${total}`, canvas.width / 2, 528);

    ctx.fillStyle = '#9c8e7e';
    ctx.font = '16px Manrope, sans-serif';
    ctx.fillText('правильных ответов', canvas.width / 2, 556);

    ctx.font = '16px Manrope, sans-serif';
    ctx.fillText(`Попыток: ${attempts}     Доработок: ${fixes}`, canvas.width / 2, 594);

    const lineY = canvas.height - 85;
    const textY = lineY - 12;

    const dateX = pad + 160;
    const signX = canvas.width - pad - 160;

    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(dateX - 100, lineY);
    ctx.lineTo(dateX + 100, lineY);
    ctx.stroke();

    ctx.fillStyle = '#4a3f35';
    ctx.font = '16px Manrope, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Дата: ' + date, dateX, textY);

    ctx.beginPath();
    ctx.moveTo(signX - 100, lineY);
    ctx.lineTo(signX + 100, lineY);
    ctx.stroke();

    ctx.font = 'italic 18px Manrope, sans-serif';
    ctx.fillStyle = '#4a3f35';
    ctx.fillText('TechEnglish Team', signX, textY);

    const link = document.createElement('a');
    link.download = `Сертификат_${name}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
}

// --- КАРТОЧКИ ЮНИТОВ ---
const unitsContainer = document.getElementById('units-container');

function renderUnitCards() {
    if (!unitsContainer) return;
    unitsContainer.innerHTML = '';

    for (let i = 0; i < 15; i++) {
        const unitNumber = i + 1;
        const card = document.createElement('div');
        card.className = 'unit-card';
        card.style.position = 'relative';
        card.innerHTML = `<h3>Unit ${unitNumber}</h3><p>${unitTitles[i]}</p>`;

        const isCurrentCompleted = pGet(`unit_${unitNumber}_completed`) === 'true';

        if (DEV_UNLOCK_ALL) {
            card.addEventListener('click', () => openUnit(unitNumber));
            if (isCurrentCompleted) {
                const checkmark = document.createElement('span');
                checkmark.style.position = 'absolute';
                checkmark.style.top = '15px';
                checkmark.style.right = '15px';
                checkmark.style.fontSize = '20px';
                checkmark.style.color = '#10b981';
                checkmark.textContent = '✔';
                card.appendChild(checkmark);
            }
        } else {
            const isFirst = unitNumber === 1;
            const isPreviousCompleted = pGet(`unit_${unitNumber - 1}_completed`) === 'true';
            if (!isFirst && !isPreviousCompleted && !isCurrentCompleted) {
                card.classList.add('locked');
            } else {
                card.addEventListener('click', () => openUnit(unitNumber));
                if (isCurrentCompleted) {
                    const checkmark = document.createElement('span');
                    checkmark.style.position = 'absolute';
                    checkmark.style.top = '15px';
                    checkmark.style.right = '15px';
                    checkmark.style.fontSize = '20px';
                    checkmark.style.color = '#10b981';
                    checkmark.textContent = '✔';
                    card.appendChild(checkmark);
                }
            }
        }
        unitsContainer.appendChild(card);
    }
}

// --- ПРОВЕРКА ОТКРЫТИЯ ИТОГОВОГО ТЕСТА ---
function checkFinalTestUnlock() {
    const navBtn = document.getElementById('nav-final-test');
    if (!navBtn) return;
    if (DEV_UNLOCK_ALL) {
        navBtn.classList.remove('locked-tab');
    } else {
        let allCompleted = true;
        for (let i = 1; i <= 15; i++) {
            if (pGet(`unit_${i}_completed`) !== 'true') { allCompleted = false; break; }
        }
        if (allCompleted) navBtn.classList.remove('locked-tab');
        else navBtn.classList.add('locked-tab');
    }
}

// ============================================================
// ИТОГОВЫЙ ТЕСТ
// ============================================================
let finalTestQuestions = [];
let finalTestAnswers = {};
let finalTestChecked = false;
let finalTestWrongIndices = [];
let finalTestCorrectCount = 0;
let finalTestFixing = false;

function getAttempts() {
    return parseInt(pGet('final_test_attempts') || '0', 10);
}
function incrementAttempts() {
    const n = getAttempts() + 1;
    pSet('final_test_attempts', String(n));
    return n;
}
function getFixes() {
    return parseInt(pGet('final_test_fixes') || '0', 10);
}
function incrementFixes() {
    const n = getFixes() + 1;
    pSet('final_test_fixes', String(n));
    return n;
}

function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}
function pickRandom(arr, n) {
    return shuffle(arr).slice(0, n);
}

// ============================================================
// БАНК ЗАДАНИЙ (ОБЪЯСНЕНИЯ НА АНГЛИЙСКОМ)
// ============================================================
const A = (text, correct, explanation) => ({ text, correct, explanation });

const BANK_BLOCK1 = [
    { question: "It moves cool air onto computer components inside the case.", options: [
        A("A fan", true, "A fan is the component that moves air to cool the parts inside the case."),
        A("A heat sink", false, "A heat sink takes heat away, but it does not move air."),
        A("A processor", false, "A processor executes program instructions, not cooling."),
        A("A power supply", false, "A power supply provides electricity to the computer.")
    ]},
    { question: "It carries out the instructions of computer programs.", options: [
        A("RAM memory", false, "RAM stores data for quick access, but it does not execute instructions."),
        A("A processor", true, "The processor (CPU) executes program instructions."),
        A("A hard drive", false, "A hard drive stores data, it does not execute instructions."),
        A("A motherboard", false, "The motherboard connects components but does not execute instructions.")
    ]},
    { question: "It is a group of numbers that identify a computer on a network.", options: [
        A("A URL address", false, "A URL is text and symbols that form a web address, not a group of numbers."),
        A("An IP address", true, "An IP address is a set of numbers that identifies a device on a network."),
        A("A domain name", false, "A domain name uses words and letters, not only numbers."),
        A("A meta tag", false, "A meta tag gives information about a web page to search engines.")
    ]},
    { question: "It is a program that receives, sends and stores email on a computer.", options: [
        A("A webmail service", false, "Webmail works in a browser and does not store email on the computer."),
        A("An email client", true, "An email client sends, receives and stores email on your computer."),
        A("An ISP provider", false, "An ISP provides Internet access, not email storage."),
        A("An SMTP server", false, "SMTP is a protocol for sending email, not a program for storing it.")
    ]},
    { question: "It delivers electricity to all parts of a computer.", options: [
        A("A power supply", true, "The power supply provides electricity to every part of the computer."),
        A("A processor", false, "The processor executes instructions, not power delivery."),
        A("A cooling fan", false, "A fan cools components, it does not supply power."),
        A("A motherboard", false, "The motherboard connects parts, but it does not deliver power itself.")
    ]},
    { question: "It is a device used to enter data into a computer.", options: [
        A("An input device", true, "Input devices are used to enter data into the computer."),
        A("A monitor", false, "A monitor displays output, it does not enter data."),
        A("A printer", false, "A printer produces output on paper."),
        A("A scanner", false, "A scanner is a specific input device, but the general term is 'input device'.")
    ]},
    { question: "It is a computer program that lets you change different aspects of an image.", options: [
        A("A graphic editing program", true, "A graphic editor lets you change colors, size, and other aspects of an image."),
        A("A web browser", false, "A web browser is used to view web pages, not edit images."),
        A("A spreadsheet", false, "A spreadsheet is for calculations and data, not image editing."),
        A("An email client", false, "An email client is for sending and receiving email, not editing images.")
    ]},
    { question: "It is a search that locates all information of a specific type in a database.", options: [
        A("A query", true, "A query searches a database for information of a certain type."),
        A("A formula", false, "A formula performs calculations in a spreadsheet."),
        A("A macro", false, "A macro automates a sequence of actions."),
        A("A sort", false, "Sorting arranges data in order; it does not search for information.")
    ]},
    { question: "It is a firm slotted board onto which computer circuitry is attached.", options: [
        A("A motherboard", true, "The motherboard is the main board where the circuitry and components are attached."),
        A("A hard drive", false, "A hard drive stores data; it is not the main circuit board."),
        A("A power supply", false, "A power supply provides electricity, not a board for circuitry."),
        A("An expansion card", false, "An expansion card adds new functions, but it is not the main board.")
    ]},
    { question: "It is memory that can be quickly accessed.", options: [
        A("RAM memory", true, "RAM is fast memory used for quick access to data."),
        A("A hard drive", false, "A hard drive is slower and used for long-term storage."),
        A("A cooling fan", false, "A fan cools components, it is not memory."),
        A("A monitor", false, "A monitor is a screen for displaying output, not memory.")
    ]},
    { question: "It is a set of words and letters that identify a company or address on the Internet.", options: [
        A("A domain name", true, "A domain name uses words and letters to identify a website or company."),
        A("An IP address", false, "An IP address is a set of numbers, not words and letters."),
        A("A URL address", false, "A URL is the full web address; a domain name is part of it."),
        A("A password", false, "A password is a secret code for access, not an address.")
    ]},
    { question: "It is a small amount of a color in something.", options: [
        A("A tint", true, "A tint is a small amount of color added to something."),
        A("A contrast", false, "Contrast is the difference between light and dark areas of an image."),
        A("An exposure", false, "Exposure is the amount of light that reaches the film or sensor."),
        A("A resolution", false, "Resolution is the clarity and detail of an image.")
    ]},
    { question: "It is a small camera that connects to a computer and broadcasts sound and video on the Internet.", options: [
        A("A webcam", true, "A webcam is a small camera that sends video and sound over the Internet."),
        A("A scanner", false, "A scanner converts paper documents into digital files."),
        A("A printer", false, "A printer produces paper copies, not video."),
        A("A monitor", false, "A monitor displays images, but it does not capture them.")
    ]},
    { question: "It is a measurement of the amount of information that a computer network can send or receive.", options: [
        A("Bandwidth", true, "Bandwidth measures how much data a network can transfer."),
        A("Resolution", false, "Resolution refers to image clarity, not network data."),
        A("Traffic", false, "Traffic is the number of users visiting a website, not network capacity."),
        A("Configuration", false, "Configuration is the set of settings for a network.")
    ]},
    { question: "It is an electronic document that proves an online business or person is who they claim to be.", options: [
        A("A digital certificate", true, "A digital certificate confirms the identity of an online business or person."),
        A("A password", false, "A password is a secret code, not a certificate."),
        A("A banner", false, "A banner is an advertisement on a website."),
        A("A meta tag", false, "A meta tag gives information about a web page to search engines.")
    ]},
    { question: "It is a unit of a spreadsheet that holds a piece of information.", options: [
        A("A cell", true, "A cell is a single unit in a spreadsheet that holds data."),
        A("A field", false, "A field is part of a database, not a spreadsheet cell."),
        A("A table", false, "A table is a collection of data, not a single unit."),
        A("A worksheet", false, "A worksheet is a whole page of a spreadsheet, not a single cell.")
    ]},
    { question: "It is an enclosure that holds the computer's components.", options: [
        A("A case", true, "The case is the enclosure that holds all the computer parts."),
        A("A motherboard", false, "The motherboard is the main circuit board, but not the enclosure."),
        A("A power supply", false, "A power supply provides electricity, not the outer enclosure."),
        A("A hard drive", false, "A hard drive stores data inside the case; it is not the case itself.")
    ]},
    { question: "It is a small wheel on a mouse used to move through a document or web page.", options: [
        A("A scroll wheel", true, "The scroll wheel lets you move up and down through a document or page."),
        A("A pointer", false, "A pointer is the arrow on the screen, not a physical wheel."),
        A("An icon", false, "An icon is a picture that represents a program or file."),
        A("A shortcut", false, "A shortcut is an icon that opens a program quickly.")
    ]},
    { question: "It is a monitor that lets users interact with the computer by touching the screen.", options: [
        A("A touch screen", true, "A touch screen lets you interact with the computer by touching it."),
        A("A webcam", false, "A webcam captures video; it does not respond to touch."),
        A("A printer", false, "A printer produces paper copies."),
        A("A scanner", false, "A scanner converts documents into digital files.")
    ]},
    { question: "It is a device that allows more than one computer to connect to a network at the same time.", options: [
        A("A router", true, "A router allows several computers to connect to a network at once."),
        A("A server", false, "A server provides services, but a router is the device that connects computers to a network."),
        A("A workstation", false, "A workstation is a powerful computer, not a network connector."),
        A("A mainframe", false, "A mainframe is a large powerful computer, not a network device.")
    ]}
];

const BANK_BLOCK2 = [
    { passage: "«The IT department is divided into three sections: quality assurance, data processing and information security. Quality assurance tests hardware and provides technical support.»", question: "Which section is responsible for testing hardware?", options: [
        A("Quality assurance", true, "Quality assurance is the section that tests hardware and gives technical support."),
        A("Data processing", false, "Data processing writes code and organizes data."),
        A("Information security", false, "Information security encodes data transfers and updates security software."),
        A("Technical support", false, "Technical support is part of quality assurance, not a separate section.")
    ]},
    { passage: "«First, all employees receive PDAs and desktop computers. But we only use those for word processing and spreadsheets. Of course, some programs are too powerful for desktops. So many employees use the faster workstations.»", question: "Why do employees use workstations?", options: [
        A("They are cheaper than desktop computers", false, "The passage does not mention price."),
        A("Some programs are too powerful for desktops", true, "The text says some programs are too powerful for desktops, so employees use faster workstations."),
        A("They are needed only on business trips", false, "Laptops and handheld PCs are used on business trips, not workstations."),
        A("They replace the server in the office", false, "The server provides access to printers, not a replacement for workstations.")
    ]},
    { passage: "«First, reconnect any loose CAT-5 cable connections. Next, investigate IP address issues. Renewing your DHCP fixes most IP problems. Next, check the router.»", question: "What should you do FIRST when network problems occur?", options: [
        A("Restart all the equipment", false, "Restarting is the final step, not the first."),
        A("Investigate the IP address", false, "IP issues are checked after cables."),
        A("Reconnect loose CAT-5 cables", true, "The first step is to reconnect any loose CAT-5 cables."),
        A("Check the router settings", false, "Checking the router comes after cables and IP issues.")
    ]},
    { passage: "«Shortcuts are special icons. They are placed on the desktop, and you can click them to get to a program quickly.»", question: "What are shortcuts on the desktop used for?", options: [
        A("To store files and folders", false, "Folders store files; shortcuts open programs."),
        A("To open a program quickly", true, "Shortcuts let you open a program quickly from the desktop."),
        A("To change the window appearance", false, "Minimize and maximize change window appearance, not shortcuts."),
        A("To close a window completely", false, "The passage does not mention closing windows.")
    ]},
    { passage: "«Next, attach the motherboard to the case. Then, connect the processor to the motherboard's primary socket. Attach the heat sink and cooling fan to the processor.»", question: "What is connected to the motherboard's primary socket?", options: [
        A("The processor", true, "The processor is connected to the motherboard's primary socket."),
        A("The hard drive", false, "The hard drive connects to the motherboard and power supply, but not to the primary socket."),
        A("The power supply", false, "The power supply is connected last, in step 6."),
        A("The heat sink", false, "The heat sink is attached to the processor, not to the socket.")
    ]},
    { passage: "«Our mouse has a wireless connection, two buttons and a scroll wheel. Our LCD monitors offer crisp images, and take up little space.»", question: "What does the catalog say about the mouse?", options: [
        A("Wireless, two buttons, a scroll wheel", true, "The mouse has a wireless connection, two buttons and a scroll wheel."),
        A("It uses only a USB connection", false, "The mouse uses a wireless connection."),
        A("It has three buttons on the side", false, "The mouse has two buttons."),
        A("It comes with the LCD monitor", false, "The mouse and monitor are described separately.")
    ]},
    { passage: "«Next, check the router. The router links LANs to the Internet. Make sure the router's configuration is correct.»", question: "What does the router connect?", options: [
        A("Local networks to the Internet", true, "The router connects local networks (LANs) to the Internet."),
        A("Printers to the main server", false, "The server provides access to printers, not the router."),
        A("Computers to the monitors", false, "The passage is about network connections, not monitors."),
        A("The processor to the motherboard", false, "The processor connects to the motherboard, not the router.")
    ]},
    { passage: "«Minimize: Hide windows without taking them off screen. Maximize: Extend windows to the full width of the screen.»", question: "What does the Minimize function do?", options: [
        A("It hides a window without closing it", true, "Minimize hides a window but does not close it."),
        A("It closes a window completely", false, "Minimize hides a window, it does not close it."),
        A("It expands a window to full screen", false, "Maximize expands a window to full screen."),
        A("It deletes a file from a folder", false, "The passage does not mention deleting files.")
    ]},
    { passage: "«Open our email client software. It sends and receives emails. It also stores them on your computer.»", question: "What does the company email client do?", options: [
        A("It sends, receives and stores emails", true, "The email client sends, receives and stores emails on your computer."),
        A("It only sends emails to other users", false, "The client also receives and stores emails."),
        A("It works only through a web browser", false, "Webmail works in a browser; the email client is a separate program."),
        A("It stores emails only on the server", false, "The client stores emails on your computer.")
    ]},
    { passage: "«TypeWrite 4.0 eliminates most compatibility issues. Now dozens more file formats work with TypeWrite. And TypeWrite 4.0 allows up to 500 macros.»", question: "What has improved in TypeWrite 4.0?", options: [
        A("Compatibility and macro support", true, "TypeWrite 4.0 improves compatibility and supports up to 500 macros."),
        A("Internet connection speed", false, "The passage does not mention Internet speed."),
        A("The quality of printed pages", false, "The passage does not mention print quality."),
        A("The size of the monitor screen", false, "The passage does not mention monitor size.")
    ]},
    { passage: "«The site has a new web host. The new host supports higher traffic to the site. The site also loads quicker.»", question: "What does the new web host provide?", options: [
        A("Higher traffic support and faster loading", true, "The new host supports more traffic and the site loads faster."),
        A("A smaller number of web pages", false, "The passage does not mention fewer pages."),
        A("A free domain name for the site", false, "The passage does not mention a free domain."),
        A("Removal of all hyperlinks", false, "The hyperlinks still work; they open new pages.")
    ]},
    { passage: "«Problem: The image is dark or has a strange tint. Solution: Adjust the contrast using a graphic editing program.»", question: "How do you fix a dark image?", options: [
        A("Adjust the contrast in an editor", true, "Adjusting the contrast fixes a dark image."),
        A("Crop the edges of the image", false, "Cropping removes unwanted parts, not darkness."),
        A("Save the file as a JPEG", false, "Saving as JPEG affects quality, not brightness."),
        A("Increase the image resolution", false, "Resolution affects sharpness, not brightness.")
    ]},
    { passage: "«Use our database program to: Organize and sort large amounts of data regarding clients... Perform complex queries.»", question: "What is the database program used for?", options: [
        A("Organizing, sorting and querying data", true, "The database organizes, sorts and queries large amounts of data."),
        A("Performing mathematical calculations", false, "Calculations are done in a spreadsheet."),
        A("Creating charts and graphs", false, "Charts and graphs are created in a spreadsheet."),
        A("Sending emails to clients", false, "The passage does not mention sending emails.")
    ]},
    { passage: "«Web Development: Learn how to make a simple website. Create coding to build sites. Explore ways to expand functionality. Discuss improving navigation and usability.»", question: "What does the Web Development class focus on?", options: [
        A("Coding, functionality and usability", true, "The class focuses on coding, functionality, navigation and usability."),
        A("Fonts and colors only", false, "Fonts and colors are part of Web Design, not Web Development."),
        A("Advertising and promotion only", false, "The passage does not mention advertising."),
        A("Printing and page layout only", false, "The passage does not mention printing.")
    ]},
    { passage: "«Data Processing: Writing code, Organizing data.»", question: "What does the Data Processing section do?", options: [
        A("Writes code and organizes data", true, "Data Processing writes code and organizes data."),
        A("Tests hardware for any problems", false, "Quality assurance tests hardware."),
        A("Encodes online data transfers", false, "Information security encodes data transfers."),
        A("Provides technical support", false, "Quality assurance provides technical support.")
    ]},
    { passage: "«Finally, our mainframe processes our largest data files. No need for a supercomputer yet!»", question: "What processes the largest data files?", options: [
        A("The mainframe computer", true, "The mainframe processes the largest data files."),
        A("The supercomputer", false, "The text says there is no need for a supercomputer yet."),
        A("The workstation", false, "Workstations run powerful programs, but the mainframe handles the largest files."),
        A("The server", false, "The server provides access to printers.")
    ]},
    { passage: "«All web browsers now support our graphics. The hyperlinks open new pages. Customers do not navigate away from the original page.»", question: "What do the hyperlinks on the new site do?", options: [
        A("They open new pages without leaving the site", true, "Hyperlinks open new pages and customers do not navigate away from the original page."),
        A("They close the website completely", false, "The passage does not mention closing the site."),
        A("They delete graphics from the page", false, "The passage does not mention deleting graphics."),
        A("They change the domain name", false, "The passage does not mention changing the domain name.")
    ]},
    { passage: "«Employees use laptops and handheld PCs only on business trips. Most employees just answer email with their cell phones.»", question: "When do employees use laptops?", options: [
        A("Only on business trips", true, "Employees use laptops only on business trips."),
        A("Every day at the office", false, "Laptops are used only on business trips."),
        A("Only when working from home", false, "The passage does not mention working from home."),
        A("Instead of desktop computers", false, "All employees receive desktop computers.")
    ]},
    { passage: "«Minimize: Hide windows without taking them off screen. Maximize: Extend windows to the full width of the screen.»", question: "What does the Maximize function do?", options: [
        A("It extends a window to full width", true, "Maximize extends a window to the full width of the screen."),
        A("It hides a window without closing it", false, "Minimize hides a window without closing it."),
        A("It closes the program completely", false, "The passage does not mention closing the program."),
        A("It deletes a file from the desktop", false, "The passage does not mention deleting files.")
    ]},
    { passage: "«Use our database program to... Search multiple tables for client information. Sort large amounts of data.»", question: "What can the database do with client information?", options: [
        A("Search multiple tables and sort large data", true, "The database can search multiple tables and sort large amounts of data."),
        A("Create charts and graphs for reports", false, "Charts and graphs are created in a spreadsheet."),
        A("Print documents for all clients", false, "The passage does not mention printing."),
        A("Send emails to all clients", false, "The passage does not mention sending emails.")
    ]}
];

const BANK_BLOCK3 = [
    { passage: "«The new server provides access to all printers. Employees use laptops and handheld PCs only on business trips.»",
      statement: "Employees use laptops every day.", answer: "false",
      explanation: "Laptops are used only on business trips, not every day." },
    { passage: "«The new server provides access to all printers. Employees use laptops and handheld PCs only on business trips.»",
      statement: "The server provides access to all printers.", answer: "true",
      explanation: "The server does provide access to all printers." },
    { passage: "«Quality assurance tests hardware and provides technical support. Data processing writes code and organizes data.»",
      statement: "Data processing tests hardware.", answer: "false",
      explanation: "Quality assurance tests hardware, not data processing." },
    { passage: "«Quality assurance tests hardware and provides technical support. Data processing writes code and organizes data.»",
      statement: "Data processing writes code.", answer: "true",
      explanation: "Data processing does write code." },
    { passage: "«I am dividing the IT department into three sections: quality assurance, data processing and information security.»",
      statement: "The company has three IT sections.", answer: "true",
      explanation: "The text says the IT department is divided into three sections." },
    { passage: "«First, reconnect any loose CAT-5 cable connections. Next, investigate IP address issues. Renewing your DHCP fixes most IP problems.»",
      statement: "Reconnecting CAT-5 cables is the first step.", answer: "true",
      explanation: "Reconnecting loose CAT-5 cables is indeed the first step." },
    { passage: "«Renewing your DHCP fixes most IP problems.»",
      statement: "DHCP fixes all network problems.", answer: "false",
      explanation: "DHCP fixes most IP problems, not all network problems." },
    { passage: "«Shortcuts are special icons placed on the desktop to get to a program quickly.»",
      statement: "Shortcuts allow you to open a program quickly.", answer: "true",
      explanation: "Shortcuts let you open programs quickly from the desktop." },
    { passage: "«Open our email client software. It sends and receives emails. It also stores them on your computer.»",
      statement: "The email client stores emails on your computer.", answer: "true",
      explanation: "The email client stores emails on your computer." },
    { passage: "«Our ISP provides one account per employee. It is for company communications and attachments only. Use a webmail provider for personal email.»",
      statement: "Employees may use webmail for personal email.", answer: "true",
      explanation: "Employees are told to use webmail for personal email." },
    { passage: "«Our ISP provides one account per employee.»",
      statement: "Each employee has several work email accounts.", answer: "false",
      explanation: "Each employee has one account, not several." },
    { passage: "«TypeWrite 4.0 eliminates most compatibility issues. Now dozens more file formats work with TypeWrite. It allows up to 500 macros.»",
      statement: "TypeWrite 4.0 supports up to 500 macros.", answer: "true",
      explanation: "TypeWrite 4.0 supports up to 500 macros." },
    { passage: "«TypeWrite 4.0 eliminates most compatibility issues. Now dozens more file formats work with TypeWrite.»",
      statement: "TypeWrite 4.0 works with only one file format.", answer: "false",
      explanation: "TypeWrite works with dozens more file formats, not just one." },
    { passage: "«The new web host supports higher traffic to the site. The site also loads quicker.»",
      statement: "The website now loads faster.", answer: "true",
      explanation: "The site loads quicker with the new host." },
    { passage: "«The hyperlinks open new pages. Customers do not navigate away from the original page.»",
      statement: "Hyperlinks take customers away from the page.", answer: "false",
      explanation: "Customers do not navigate away from the original page." },
    { passage: "«Attach the motherboard to the case. Then, connect the processor to the motherboard's primary socket.»",
      statement: "The processor connects to the motherboard's socket.", answer: "true",
      explanation: "The processor connects to the motherboard's primary socket." },
    { passage: "«Attach the motherboard to the case. Then, connect the processor to the motherboard's primary socket.»",
      statement: "The motherboard is attached to the processor.", answer: "false",
      explanation: "The motherboard is attached to the case, not to the processor." },
    { passage: "«Problem: The image is dark. Solution: Adjust the contrast using a graphic editing program.»",
      statement: "Contrast helps fix a dark image.", answer: "true",
      explanation: "Adjusting contrast is the solution for a dark image." },
    { passage: "«Problem: There is white space around the image. Solution: Crop the picture. This removes unnecessary parts.»",
      statement: "To fix a dark image you should crop it.", answer: "false",
      explanation: "Cropping removes unwanted parts, but does not fix darkness." },
    { passage: "«Use our database program to organize and sort large amounts of data regarding clients. Perform complex queries.»",
      statement: "The database can perform complex queries.", answer: "true",
      explanation: "The database can perform complex queries." }
];

const BANK_BLOCK4 = [
    { question: "A LAN connects computers with…", options: [
        A("CAT-5 cables", true, "A LAN uses CAT-5 cables to connect computers."),
        A("wireless signals", false, "Wireless signals are used by a WLAN, not a LAN."),
        A("USB ports", false, "USB is for connecting peripherals, not for LAN networking."),
        A("power supplies", false, "A power supply provides electricity, not network connections.")
    ]},
    { question: "A WLAN connects computers with…", options: [
        A("wireless signals", true, "A WLAN uses wireless signals instead of cables."),
        A("CAT-5 cables", false, "CAT-5 cables are used by a LAN, not a WLAN."),
        A("USB ports", false, "USB is for peripherals, not for WLAN."),
        A("printers", false, "A printer is an output device, not a networking method.")
    ]},
    { question: "To crop an image means to…", options: [
        A("cut off unwanted parts", true, "Cropping cuts off unwanted parts of an image."),
        A("increase its resolution", false, "Resolution affects image clarity, not cropping."),
        A("change its tint", false, "Tint is a small amount of color, not cropping."),
        A("save it as JPEG", false, "JPEG is a file format, not a cropping action.")
    ]},
    { question: "To resize an image means to…", options: [
        A("make it bigger or smaller", true, "Resizing changes the size of an image."),
        A("crop it", false, "Cropping cuts off parts; it does not change the size."),
        A("change its contrast", false, "Contrast is the difference between light and dark areas."),
        A("print it", false, "Printing produces a paper copy, not a size change.")
    ]},
    { question: "A spreadsheet is used to…", options: [
        A("perform calculations and create charts", true, "Spreadsheets perform calculations and create charts."),
        A("store large databases", false, "Databases store large amounts of data, not spreadsheets."),
        A("send emails", false, "Email clients send emails, not spreadsheets."),
        A("edit images", false, "Graphic editors edit images, not spreadsheets.")
    ]},
    { question: "A database is used to…", options: [
        A("organize, sort and query large data", true, "A database organizes, sorts and queries large amounts of data."),
        A("create charts and graphs", false, "Charts and graphs are created in spreadsheets."),
        A("print documents", false, "Printers produce documents, not databases."),
        A("browse websites", false, "Web browsers browse websites, not databases.")
    ]},
    { question: "An email client is used to…", options: [
        A("send, receive and store emails", true, "An email client sends, receives and stores emails."),
        A("browse the web", false, "Web browsers browse the web, not email clients."),
        A("edit photos", false, "Graphic editors edit photos, not email clients."),
        A("calculate profits", false, "Spreadsheets calculate profits, not email clients.")
    ]},
    { question: "A web browser is used to…", options: [
        A("view web pages on the Internet", true, "A web browser lets you view web pages."),
        A("send emails", false, "Email clients send emails, not browsers."),
        A("print documents", false, "Printers produce paper copies, not browsers."),
        A("edit images", false, "Graphic editors edit images, not browsers.")
    ]},
    { question: "A router is used to…", options: [
        A("connect computers to a network", true, "A router connects several computers to a network."),
        A("print documents", false, "Printers produce documents, not routers."),
        A("store data", false, "Hard drives store data, not routers."),
        A("scan images", false, "Scanners convert images to digital files, not routers.")
    ]},
    { question: "A processor is used to…", options: [
        A("carry out program instructions", true, "The processor executes program instructions."),
        A("store data long-term", false, "Hard drives store data long-term."),
        A("cool components", false, "Cooling fans cool components."),
        A("supply electricity", false, "Power supplies deliver electricity.")
    ]},
    { question: "RAM is used to…", options: [
        A("store data with quick access", true, "RAM provides fast access to data."),
        A("store data long-term", false, "Hard drives store data long-term."),
        A("supply electricity", false, "Power supplies deliver electricity."),
        A("cool the processor", false, "Cooling fans cool the processor.")
    ]},
    { question: "A hard drive is used to…", options: [
        A("store data electronically", true, "A hard drive stores data electronically."),
        A("process instructions", false, "Processors execute instructions."),
        A("display images", false, "Monitors display images."),
        A("connect to the Internet", false, "Routers connect computers to the Internet.")
    ]},
    { question: "A scanner is used to…", options: [
        A("transfer printed documents into a computer", true, "Scanners convert printed documents into digital files."),
        A("print documents", false, "Printers produce paper copies."),
        A("record sound", false, "Microphones record sound."),
        A("display images", false, "Monitors display images.")
    ]},
    { question: "A printer is used to…", options: [
        A("transfer ink onto paper", true, "Printers transfer ink onto paper."),
        A("scan documents", false, "Scanners convert documents into digital files."),
        A("record sound", false, "Microphones record sound."),
        A("display images", false, "Monitors display images.")
    ]},
    { question: "A microphone is used to…", options: [
        A("record sound", true, "Microphones are used to record sound."),
        A("print documents", false, "Printers produce paper copies."),
        A("display images", false, "Monitors display images."),
        A("scan documents", false, "Scanners convert documents into digital files.")
    ]},
    { question: "A monitor is used to…", options: [
        A("display text, video, or images", true, "Monitors display text, video and images."),
        A("print documents", false, "Printers produce paper copies."),
        A("record sound", false, "Microphones record sound."),
        A("scan documents", false, "Scanners convert documents into digital files.")
    ]},
    { question: "A macro is used to…", options: [
        A("automate actions with a short keystroke", true, "Macros automate actions with a short keystroke."),
        A("change the page layout", false, "Layout refers to how items are arranged, not macros."),
        A("check spelling in a document", false, "Spell check finds spelling errors."),
        A("change the file format", false, "File format is the type of file, not a macro.")
    ]},
    { question: "A template is used to…", options: [
        A("provide a blank layout for documents", true, "Templates provide a ready-made blank layout."),
        A("check spelling in a document", false, "Spell check finds spelling errors."),
        A("change the document fonts", false, "Fonts define the style of characters."),
        A("print documents", false, "Printers produce paper copies.")
    ]},
    { question: "Spell check is used to…", options: [
        A("find spelling errors in a document", true, "Spell check finds spelling errors in a document."),
        A("change the page layout", false, "Layout refers to the arrangement of items."),
        A("create a macro", false, "Macros automate actions."),
        A("change the file format", false, "File format is the type of file.")
    ]},
    { question: "A hyperlink is used to…", options: [
        A("go to a different web page", true, "Hyperlinks take you to different web pages."),
        A("print a document", false, "Printers produce paper copies."),
        A("store data", false, "Hard drives store data."),
        A("record sound", false, "Microphones record sound.")
    ]}
];

const BANK_BLOCK5 = [
    { situation: "You are a new employee. You need to get access to a workstation. What do you say?",
      options: [
        A("How do I get access to a workstation?", true, "This is the right question to ask about getting access to a workstation."),
        A("Where are the laptops located?", false, "This is about laptops, not access to a workstation."),
        A("Do we have laptops in the office?", false, "This does not help you get access to a workstation."),
        A("What kind of programs do you use?", false, "This is about programs, not workstation access.")
    ]},
    { situation: "You want to send a file together with an email. What do you do?",
      options: [
        A("Attach the file to the email.", true, "An attachment is a file sent together with an email."),
        A("Print the file first.", false, "Printing is not sending a file by email."),
        A("Scan the file into the system.", false, "Scanning is not sending a file by email."),
        A("Delete the file from the folder.", false, "Deleting a file does not send it.")
    ]},
    { situation: "The computer does not connect to the network. What do you check FIRST?",
      options: [
        A("Reconnect any loose CAT-5 cables.", true, "The first step is to reconnect loose CAT-5 cables."),
        A("Buy a new router for the office.", false, "You check the router later; you do not buy a new one first."),
        A("Reinstall the operating system.", false, "Reinstalling the OS is not the first step for network issues."),
        A("Replace the hard drive in the PC.", false, "Replacing the hard drive is unrelated to network connection.")
    ]},
    { situation: "The image is too dark. What do you do?",
      options: [
        A("Adjust the contrast in the editor.", true, "Adjusting contrast fixes a dark image."),
        A("Crop the edges of the image.", false, "Cropping removes unwanted parts, not darkness."),
        A("Save the image as a JPEG file.", false, "Saving as JPEG affects quality, not brightness."),
        A("Resize the image to be smaller.", false, "Resizing changes size, not brightness.")
    ]},
    { situation: "You need to calculate monthly profit. Which program do you use?",
      options: [
        A("A spreadsheet program", true, "Spreadsheets are used for calculations like profit."),
        A("A database program", false, "Databases store data but do not perform calculations as their main purpose."),
        A("A word processor", false, "Word processors are for writing text, not calculations."),
        A("A graphic editor", false, "Graphic editors work with images, not calculations.")
    ]},
    { situation: "You need to find all clients from Moscow in the database. What do you do?",
      options: [
        A("Perform a query in the database.", true, "A query searches a database for specific information."),
        A("Create a formula in a spreadsheet.", false, "A formula performs calculations, not database searches."),
        A("Print a document for each client.", false, "Printing is not searching a database."),
        A("Send an email to each client.", false, "Sending emails is not searching a database.")
    ]},
    { situation: "You want to quickly open a program from the desktop. What do you use?",
      options: [
        A("A shortcut icon on the desktop.", true, "Shortcuts let you open programs quickly from the desktop."),
        A("A folder with files inside.", false, "Folders store files; they do not open programs quickly."),
        A("A menu with a list of commands.", false, "Menus list commands, but shortcuts are for quick access."),
        A("A window with the program open.", false, "A window is a program's workspace, not a shortcut.")
    ]},
    { situation: "You want to hide a window without closing it. What do you do?",
      options: [
        A("Click the Minimize button.", true, "Minimize hides a window without closing it."),
        A("Click the Maximize button.", false, "Maximize expands a window to full width."),
        A("Close the window completely.", false, "Closing the window is not hiding it."),
        A("Delete the file from the folder.", false, "Deleting a file does not affect the window.")
    ]},
    { situation: "You want the window to fill the entire screen. What do you do?",
      options: [
        A("Click the Maximize button.", true, "Maximize extends a window to full screen."),
        A("Click the Minimize button.", false, "Minimize hides a window without closing it."),
        A("Close the window completely.", false, "Closing the window does not maximize it."),
        A("Drag the window to the corner.", false, "Dragging moves a window but does not maximize it.")
    ]},
    { situation: "You want to save a document in a different format. What do you do?",
      options: [
        A("Change the file format of the document.", true, "Changing the file format saves the document in a different type."),
        A("Change the font of the document.", false, "Font is the style of characters, not the file format."),
        A("Change the layout of the document.", false, "Layout is the arrangement of items, not the format."),
        A("Run spell check on the document.", false, "Spell check finds spelling errors, not file formats.")
    ]},
    { situation: "The email has many spelling errors. What do you do?",
      options: [
        A("Run spell check on the document.", true, "Spell check finds and fixes spelling errors."),
        A("Change the font of the document.", false, "Font is the style of characters, not a spelling fix."),
        A("Change the layout of the document.", false, "Layout is the arrangement of items, not spelling."),
        A("Create a macro for the document.", false, "Macros automate actions, not spelling fixes.")
    ]},
    { situation: "You want to automate repetitive typing tasks. What do you create?",
      options: [
        A("A macro for the document.", true, "Macros automate repetitive typing tasks."),
        A("A template for the document.", false, "Templates provide a ready-made layout, not automation."),
        A("A new font for the document.", false, "Fonts change character style, not automation."),
        A("A new layout for the document.", false, "Layout is the arrangement of items, not automation.")
    ]},
    { situation: "You need a ready-made layout for a new document. What do you choose?",
      options: [
        A("A template for the document.", true, "Templates provide a ready-made layout."),
        A("A macro for the document.", false, "Macros automate actions, not layouts."),
        A("A new font for the document.", false, "Fonts change character style, not layout."),
        A("A hyperlink for the document.", false, "Hyperlinks go to web pages, not layouts.")
    ]},
    { situation: "You want the website to look attractive. What do you use?",
      options: [
        A("CSS styles for the website.", true, "CSS decides how a web page looks."),
        A("HTML code for the website.", false, "HTML builds the structure, not the visual style."),
        A("SMTP server for the website.", false, "SMTP is for sending email, not website style."),
        A("JPEG format for the website.", false, "JPEG is an image format, not a style language.")
    ]},
    { situation: "You want the website structure to be clear to the browser. What do you use?",
      options: [
        A("HTML code for the website.", true, "HTML builds the structure of a website."),
        A("CSS styles for the website.", false, "CSS controls how the site looks, not its structure."),
        A("POP3 server for the website.", false, "POP3 is for receiving email, not website structure."),
        A("USB port for the website.", false, "USB is a hardware port, not website structure.")
    ]},
    { situation: "You want the website to be found by search engines. What do you add?",
      options: [
        A("Meta tags to the website code.", true, "Meta tags help search engines understand and find the site."),
        A("A webcam for the website.", false, "A webcam is a camera, not related to search engines."),
        A("A printer for the website.", false, "A printer produces paper copies, not search visibility."),
        A("A scanner for the website.", false, "A scanner converts documents, not search visibility.")
    ]},
    { situation: "You want to hold videoconferences with several cities. What do you need?",
      options: [
        A("A video bridge for the system.", true, "A video bridge allows multipoint videoconferences."),
        A("A webcam only for the system.", false, "A webcam is enough only for basic one-on-one videoconferencing."),
        A("A printer for the system.", false, "A printer does not help with videoconferences."),
        A("A scanner for the system.", false, "A scanner does not help with videoconferences.")
    ]},
    { situation: "You want to sell products online. What do you create?",
      options: [
        A("An e-commerce website.", true, "E-commerce websites are used to sell products online."),
        A("A spreadsheet for calculations.", false, "Spreadsheets are for calculations, not online selling."),
        A("A word document for the shop.", false, "Word documents are not used for online selling."),
        A("A database query for the shop.", false, "A query searches data, it does not sell products.")
    ]},
    { situation: "You want to earn a percentage of sales by sending traffic to another website. What do you become?",
      options: [
        A("An affiliate of the business.", true, "An affiliate earns a percentage of sales by sending traffic."),
        A("A certificate authority for the business.", false, "A certificate authority verifies certificates, not sales."),
        A("A web host for the business.", false, "A web host provides server space, not sales commissions."),
        A("An ISP for the business.", false, "An ISP provides Internet access, not sales commissions.")
    ]},
    { situation: "You want to confirm that an online store is genuine. What do you check?",
      options: [
        A("A digital certificate for the store.", true, "A digital certificate proves an online business is genuine."),
        A("A banner for the store's products.", false, "A banner is an advertisement, not a proof of identity."),
        A("A shopping cart for the store.", false, "A shopping cart is for purchases, not identity proof."),
        A("A meta tag for the store's page.", false, "A meta tag gives information to search engines, not identity proof.")
    ]}
];

// ============================================================
// СБОРКА ВАРИАНТА
// ============================================================
function buildVariant() {
    const selected = [];
    const blocks = [
        { title: "Блок 1. Слова: определение и термин", bank: BANK_BLOCK1, type: "mc" },
        { title: "Блок 2. Чтение: понимание текста", bank: BANK_BLOCK2, type: "mc" },
        { title: "Блок 3. Чтение: верно или неверно", bank: BANK_BLOCK3, type: "tf" },
        { title: "Блок 4. Слова: логическое продолжение", bank: BANK_BLOCK4, type: "mc" },
        { title: "Блок 5. Ситуация и правильная реакция", bank: BANK_BLOCK5, type: "mc" }
    ];

    blocks.forEach((b, blockIdx) => {
        let bank = b.bank;
        if (b.type === "tf") {
            bank = bank.filter(item => item.answer === "true" || item.answer === "false");
        }
        const picked = pickRandom(bank, 4);
        picked.forEach(item => {
            if (b.type === "tf") {
                selected.push({
                    block: b.title,
                    blockIndex: blockIdx,
                    question: item.statement,
                    passage: item.passage,
                    options: [
                        { text: "True", correct: item.answer === "true", explanation: item.explanation },
                        { text: "False", correct: item.answer === "false", explanation: item.explanation }
                    ]
                });
            } else {
                const shuffledOptions = shuffle(item.options);
                selected.push({
                    block: b.title,
                    blockIndex: blockIdx,
                    question: item.question,
                    passage: item.passage || null,
                    situation: item.situation || null,
                    options: shuffledOptions
                });
            }
        });
    });

    return selected;
}

// ============================================================
// СОХРАНЕНИЕ / ВОССТАНОВЛЕНИЕ СОСТОЯНИЯ ТЕСТА
// ============================================================
function saveFinalTestState() {
    const state = {
        questions: finalTestQuestions,
        answers: finalTestAnswers,
        checked: finalTestChecked,
        wrongIndices: finalTestWrongIndices,
        correctCount: finalTestCorrectCount,
        fixing: finalTestFixing,
        fixWrongQuestions: window._fixWrongQuestions,
        fixAnswers: window._fixAnswers
    };
    pSet('final_test_state', JSON.stringify(state));
}

function loadFinalTestState() {
    const raw = pGet('final_test_state');
    if (!raw) return null;
    try {
        return JSON.parse(raw);
    } catch (e) {
        return null;
    }
}

function clearFinalTestState() {
    pRemove('final_test_state');
}

// ============================================================
// ИНИЦИАЛИЗАЦИЯ
// ============================================================
function initFinalTest() {
    const content = document.getElementById('final-test-content');
    const checkBtn = document.getElementById('btn-check-final');
    const retryBtn = document.getElementById('btn-retry-final');
    const fixBtn = document.getElementById('btn-fix-final');
    const resultEl = document.getElementById('final-test-result');
    const attemptsEl = document.getElementById('final-test-attempts');
    const introEl = document.getElementById('final-test-intro');
    const goProfileBtn = document.getElementById('btn-go-profile');
    if (goProfileBtn) goProfileBtn.style.display = 'none';

    const savedState = loadFinalTestState();

    if (savedState && savedState.questions && savedState.questions.length > 0) {
        finalTestQuestions = savedState.questions;
        finalTestAnswers = savedState.answers || {};
        finalTestChecked = savedState.checked || false;
        finalTestWrongIndices = savedState.wrongIndices || [];
        finalTestCorrectCount = savedState.correctCount || 0;
        finalTestFixing = savedState.fixing || false;
        window._fixWrongQuestions = savedState.fixWrongQuestions || null;
        window._fixAnswers = savedState.fixAnswers || {};

        if (introEl) introEl.textContent = finalTestChecked
            ? 'Вы уже прошли этот тест. Результат сохранён.'
            : 'Прочитайте задания и выберите правильный вариант.';

        if (!content) return;
        content.innerHTML = '';

        let currentBlock = '';
        finalTestQuestions.forEach((q, idx) => {
            if (q.block !== currentBlock) {
                currentBlock = q.block;
                const blockHeader = document.createElement('h3');
                blockHeader.className = 'final-test-block-title';
                blockHeader.textContent = currentBlock;
                content.appendChild(blockHeader);
            }

            const qDiv = document.createElement('div');
            qDiv.className = 'final-test-question';
            qDiv.dataset.index = idx;

            let html = `<h4>${idx + 1}. ${q.question || ''}</h4>`;
            if (q.passage) {
                html += `<div class="question-passage">${q.passage}</div>`;
            }
            if (q.situation && q.situation !== "undefined") {
                html += `<div class="question-passage" style="font-style:normal;">Situation: ${q.situation}</div>`;
            }
            html += `<div class="test-options">`;
            q.options.forEach((opt, optIdx) => {
                const isSelected = finalTestAnswers[idx] === optIdx;
                const isCorrect = finalTestChecked && opt.correct;
                const isWrong = finalTestChecked && isSelected && !opt.correct;
                let cls = 'test-option';
                if (isSelected && !finalTestChecked) cls += ' selected';
                if (isCorrect) cls += ' correct';
                if (isWrong) cls += ' wrong';
                const disabled = finalTestChecked ? 'disabled' : '';
                html += `<label class="${cls}" data-opt="${optIdx}">
                    <input type="radio" name="q_${idx}" value="${optIdx}" ${isSelected ? 'checked' : ''} ${disabled} onchange="selectFinalAnswer(${idx}, ${optIdx})" style="display:none">
                    <span>${opt.text}</span>
                </label>`;
            });
            html += `</div>`;

            qDiv.innerHTML = html;

            if (finalTestChecked) {
                const selected = finalTestAnswers[idx];
                const correctIdx = q.options.findIndex(o => o.correct);
                if (selected === undefined || !q.options[selected].correct) {
                    const correctOpt = q.options[correctIdx];
                    const explain = document.createElement('div');
                    explain.className = 'explanation';
                    explain.innerHTML = `<span class="explain-note">${correctOpt.explanation}</span>`;
                    qDiv.appendChild(explain);
                }
            }

            content.appendChild(qDiv);
        });

        if (checkBtn) checkBtn.style.display = finalTestChecked ? 'none' : 'block';

        if (finalTestChecked) {
            const grade = pGet('final_test_grade');
            const g = parseInt(grade || '0', 10);
            const status = g === 5 ? 'passed' : 'failed';
            const score = pGet('final_test_score');
            const total = pGet('final_test_total');
            const percent = total ? Math.round(parseInt(score, 10) / parseInt(total, 10) * 100) : 0;

            if (resultEl) {
                resultEl.className = 'paper-result ' + status;
                resultEl.dataset.grade = g;
                resultEl.innerHTML = `
                    <span class="grade-big">${g}</span>
                    <div class="score-line">Правильных ответов: ${score} из ${total} (${percent}%)</div>
                    <div class="score-line">${g === 5 ? 'Тест сдан. Сертификат доступен в профиле.' : 'Тест не сдан. Для сдачи нужно 18–20 правильных ответов.'}</div>
                `;
            }

            if (retryBtn) retryBtn.style.display = 'none';
            if (fixBtn) fixBtn.style.display = 'none';
            if (goProfileBtn) goProfileBtn.style.display = 'none';

            if (g === 5) {
                if (goProfileBtn) goProfileBtn.style.display = 'block';
            } else if (g === 4) {
                if (fixBtn) {
                    fixBtn.style.display = 'block';
                    fixBtn.textContent = 'Исправить ошибки';
                    fixBtn.onclick = startFixMode;
                }
            } else {
                if (retryBtn) {
                    retryBtn.style.display = 'block';
                    retryBtn.textContent = 'Пройти заново';
                }
            }
        } else {
            if (resultEl) resultEl.innerHTML = '';
        }

        if (attemptsEl) {
            const attempts = getAttempts();
            attemptsEl.textContent = attempts > 0 ? `Попыток: ${attempts}` : '';
        }
        return;
    }

    finalTestQuestions = buildVariant();
    finalTestAnswers = {};
    finalTestChecked = false;
    finalTestWrongIndices = [];
    finalTestCorrectCount = 0;
    finalTestFixing = false;
    window._fixWrongQuestions = null;
    window._fixAnswers = null;

    if (introEl) introEl.textContent = 'Прочитайте задания и выберите правильный вариант.';
    if (!content) return;
    content.innerHTML = '';

    let currentBlock = '';
    finalTestQuestions.forEach((q, idx) => {
        if (q.block !== currentBlock) {
            currentBlock = q.block;
            const blockHeader = document.createElement('h3');
            blockHeader.className = 'final-test-block-title';
            blockHeader.textContent = currentBlock;
            content.appendChild(blockHeader);
        }

        const qDiv = document.createElement('div');
        qDiv.className = 'final-test-question';
        qDiv.dataset.index = idx;

        let html = `<h4>${idx + 1}. ${q.question || ''}</h4>`;
        if (q.passage) {
            html += `<div class="question-passage">${q.passage}</div>`;
        }
        if (q.situation && q.situation !== "undefined") {
            html += `<div class="question-passage" style="font-style:normal;">Situation: ${q.situation}</div>`;
        }
        html += `<div class="test-options">`;
        q.options.forEach((opt, optIdx) => {
            html += `<label class="test-option" data-opt="${optIdx}">
                <input type="radio" name="q_${idx}" value="${optIdx}" onchange="selectFinalAnswer(${idx}, ${optIdx})" style="display:none">
                <span>${opt.text}</span>
            </label>`;
        });
        html += `</div>`;
        qDiv.innerHTML = html;
        content.appendChild(qDiv);
    });

    if (checkBtn) checkBtn.style.display = 'block';
    if (retryBtn) retryBtn.style.display = 'none';
    if (fixBtn) fixBtn.style.display = 'none';
    if (resultEl) resultEl.innerHTML = '';
    if (attemptsEl) {
        const attempts = getAttempts();
        attemptsEl.textContent = attempts > 0 ? `Попыток: ${attempts}` : '';
    }

    saveFinalTestState();
}

function selectFinalAnswer(qIdx, optIdx) {
    if (finalTestChecked) return;
    finalTestAnswers[qIdx] = optIdx;
    const qDiv = document.querySelector(`.final-test-question[data-index="${qIdx}"]`);
    if (!qDiv) return;
    qDiv.querySelectorAll('.test-option').forEach((el, i) => {
        el.classList.toggle('selected', i === optIdx);
    });
    saveFinalTestState();
}

function checkFinalTestAnswers() {
    if (finalTestChecked) return;

    if (finalTestFixing && window._fixWrongQuestions) {
        let newCorrect = 0;
        const stillWrongQuestions = [];

        window._fixWrongQuestions.forEach((q, localIdx) => {
            const qDiv = document.querySelector(`.final-test-question[data-index="${localIdx}"]`);
            if (!qDiv) return;
            const selected = window._fixAnswers[localIdx];
            const correctIdx = q.options.findIndex(o => o.correct);
            const options = qDiv.querySelectorAll('.test-option');

            options.forEach((optEl, optIdx) => {
                optEl.classList.remove('selected');
                const input = optEl.querySelector('input');
                if (input) input.disabled = true;
                if (selected !== undefined && optIdx === correctIdx) optEl.classList.add('correct');
                if (selected !== undefined && optIdx === selected && !q.options[optIdx].correct) optEl.classList.add('wrong');
            });

            if (selected === undefined || !q.options[selected].correct) {
                const correctOpt = q.options[correctIdx];
                const explain = document.createElement('div');
                explain.className = 'explanation';
                explain.innerHTML = `<span class="explain-note">${correctOpt.explanation}</span>`;
                qDiv.appendChild(explain);
            }

            if (selected !== undefined && q.options[selected].correct) newCorrect++;
            else stillWrongQuestions.push(q);
        });

        finalTestChecked = true;

        const total = finalTestQuestions.length;
        const totalCorrect = finalTestCorrectCount + newCorrect;
        const intGrade = totalCorrect >= 18 ? 5 : totalCorrect >= 14 ? 4 : totalCorrect >= 10 ? 3 : 2;
        const percent = Math.round(totalCorrect / total * 100);

        pSet('final_test_grade', String(intGrade));
        pSet('final_test_passed', intGrade === 5 ? 'true' : 'false');
        pSet('final_test_score', String(totalCorrect));
        pSet('final_test_total', String(total));
        pSet('final_test_last_attempt', new Date().toISOString());

        const resultEl = document.getElementById('final-test-result');
        const attemptsEl = document.getElementById('final-test-attempts');
        const checkBtn = document.getElementById('btn-check-final');
        const fixBtn = document.getElementById('btn-fix-final');
        const retryBtn = document.getElementById('btn-retry-final');
        const goProfileBtn = document.getElementById('btn-go-profile');

        if (resultEl) {
            const status = intGrade === 5 ? 'passed' : 'failed';
            resultEl.className = 'paper-result ' + status;
            resultEl.dataset.grade = intGrade;
            resultEl.innerHTML = `
                <span class="grade-big">${intGrade}</span>
                <div class="score-line">Правильных ответов: ${totalCorrect} из ${total} (${percent}%)</div>
                <div class="score-line">${intGrade === 5 ? 'Тест сдан. Сертификат доступен в профиле.' : 'Тест не сдан. Для сдачи нужно 18–20 правильных ответов.'}</div>
            `;
        }
        if (attemptsEl) attemptsEl.textContent = `Попыток: ${getAttempts()}`;
        if (checkBtn) checkBtn.style.display = 'none';

        if (retryBtn) retryBtn.style.display = 'none';
        if (fixBtn) fixBtn.style.display = 'none';
        if (goProfileBtn) goProfileBtn.style.display = 'none';

        if (intGrade === 5) {
            if (goProfileBtn) goProfileBtn.style.display = 'block';
        } else if (intGrade === 4 && stillWrongQuestions.length > 0 && fixBtn) {
            fixBtn.style.display = 'block';
            fixBtn.textContent = `Исправить ошибки (${stillWrongQuestions.length})`;
            fixBtn.onclick = () => {
                finalTestWrongIndices = stillWrongQuestions.map(q => finalTestQuestions.indexOf(q));
                finalTestCorrectCount = totalCorrect;
                startFixMode();
            };
        } else if (retryBtn) {
            retryBtn.style.display = 'block';
            retryBtn.textContent = 'Пройти заново';
        }

        saveFinalTestState();
        updateProfile();
        return;
    }

    let correctCount = 0;
    const total = finalTestQuestions.length;
    const wrongIndices = [];

    finalTestQuestions.forEach((q, idx) => {
        const qDiv = document.querySelector(`.final-test-question[data-index="${idx}"]`);
        if (!qDiv) return;
        const selected = finalTestAnswers[idx];
        const correctIdx = q.options.findIndex(o => o.correct);
        const options = qDiv.querySelectorAll('.test-option');

        options.forEach((optEl, optIdx) => {
            optEl.classList.remove('selected');
            const input = optEl.querySelector('input');
            if (input) input.disabled = true;

            if (selected !== undefined && optIdx === correctIdx) optEl.classList.add('correct');
            if (selected !== undefined && optIdx === selected && !q.options[optIdx].correct) optEl.classList.add('wrong');
        });

        if (selected === undefined || !q.options[selected].correct) {
            const correctOpt = q.options[correctIdx];
            const explain = document.createElement('div');
            explain.className = 'explanation';
            explain.innerHTML = `<span class="explain-note">${correctOpt.explanation}</span>`;
            qDiv.appendChild(explain);
        }

        if (selected !== undefined && q.options[selected].correct) {
            correctCount++;
        } else {
            wrongIndices.push(idx);
        }
    });

    finalTestChecked = true;
    finalTestCorrectCount = correctCount;
    finalTestWrongIndices = wrongIndices;

    let intGrade;
    if (correctCount >= 18) intGrade = 5;
    else if (correctCount >= 14) intGrade = 4;
    else if (correctCount >= 10) intGrade = 3;
    else intGrade = 2;

    const percent = Math.round(correctCount / total * 100);

    incrementAttempts();
    pSet('final_test_grade', String(intGrade));
    pSet('final_test_passed', intGrade === 5 ? 'true' : 'false');
    pSet('final_test_score', String(correctCount));
    pSet('final_test_total', String(total));
    pSet('final_test_last_attempt', new Date().toISOString());

    const resultEl = document.getElementById('final-test-result');
    const attemptsEl = document.getElementById('final-test-attempts');
    const checkBtn = document.getElementById('btn-check-final');
    const fixBtn = document.getElementById('btn-fix-final');
    const retryBtn = document.getElementById('btn-retry-final');
    const goProfileBtn = document.getElementById('btn-go-profile');

    if (resultEl) {
        const status = intGrade === 5 ? 'passed' : 'failed';
        resultEl.className = 'paper-result ' + status;
        resultEl.dataset.grade = intGrade;
        resultEl.innerHTML = `
            <span class="grade-big">${intGrade}</span>
            <div class="score-line">Правильных ответов: ${correctCount} из ${total} (${percent}%)</div>
            <div class="score-line">${intGrade === 5 ? 'Тест сдан. Сертификат доступен в профиле.' : 'Тест не сдан. Для сдачи нужно 18–20 правильных ответов.'}</div>
        `;
    }
    if (attemptsEl) attemptsEl.textContent = `Попыток: ${getAttempts()}`;
    if (checkBtn) checkBtn.style.display = 'none';

    if (retryBtn) retryBtn.style.display = 'none';
    if (fixBtn) fixBtn.style.display = 'none';
    if (goProfileBtn) goProfileBtn.style.display = 'none';

    if (intGrade === 5) {
        if (goProfileBtn) goProfileBtn.style.display = 'block';
    } else if (intGrade === 4 && wrongIndices.length > 0 && fixBtn) {
        fixBtn.style.display = 'block';
        fixBtn.textContent = `Исправить ошибки (${wrongIndices.length})`;
        fixBtn.onclick = startFixMode;
    } else if (retryBtn) {
        retryBtn.style.display = 'block';
        retryBtn.textContent = 'Пройти заново';
    }

    saveFinalTestState();
    updateProfile();
}

function startFixMode() {
    finalTestFixing = true;
    finalTestChecked = false;
    incrementFixes();

    const content = document.getElementById('final-test-content');
    const checkBtn = document.getElementById('btn-check-final');
    const resultEl = document.getElementById('final-test-result');
    const fixBtn = document.getElementById('btn-fix-final');
    const retryBtn = document.getElementById('btn-retry-final');
    const goProfileBtn = document.getElementById('btn-go-profile');
    const introEl = document.getElementById('final-test-intro');

    if (retryBtn) retryBtn.style.display = 'none';
    if (fixBtn) fixBtn.style.display = 'none';
    if (goProfileBtn) goProfileBtn.style.display = 'none';

    const wrongQuestions = finalTestWrongIndices.map(i => finalTestQuestions[i]);
    window._fixWrongQuestions = wrongQuestions;
    window._fixAnswers = {};

    if (introEl) introEl.textContent = `Исправьте ошибки: осталось ${wrongQuestions.length} вопрос(ов).`;

    content.innerHTML = '';
    let currentBlock = '';
    wrongQuestions.forEach((q, localIdx) => {
        if (q.block !== currentBlock) {
            currentBlock = q.block;
            const blockHeader = document.createElement('h3');
            blockHeader.className = 'final-test-block-title';
            blockHeader.textContent = currentBlock;
            content.appendChild(blockHeader);
        }

        const qDiv = document.createElement('div');
        qDiv.className = 'final-test-question';
        qDiv.dataset.index = localIdx;

        let html = `<h4>${localIdx + 1}. ${q.question || ''}</h4>`;
        if (q.passage) html += `<div class="question-passage">${q.passage}</div>`;
        if (q.situation && q.situation !== "undefined") {
            html += `<div class="question-passage" style="font-style:normal;">Situation: ${q.situation}</div>`;
        }
        html += `<div class="test-options">`;
        q.options.forEach((opt, optIdx) => {
            html += `<label class="test-option" data-opt="${optIdx}">
                <input type="radio" name="fq_${localIdx}" value="${optIdx}" onchange="selectFixAnswer(${localIdx}, ${optIdx})" style="display:none">
                <span>${opt.text}</span>
            </label>`;
        });
        html += `</div>`;
        qDiv.innerHTML = html;
        content.appendChild(qDiv);
    });

    if (checkBtn) checkBtn.style.display = 'block';
    if (resultEl) resultEl.innerHTML = '';

    saveFinalTestState();
}

function selectFixAnswer(localIdx, optIdx) {
    if (finalTestChecked) return;
    window._fixAnswers[localIdx] = optIdx;
    const qDiv = document.querySelector(`.final-test-question[data-index="${localIdx}"]`);
    if (!qDiv) return;
    qDiv.querySelectorAll('.test-option').forEach((el, i) => {
        el.classList.toggle('selected', i === optIdx);
    });
    saveFinalTestState();
}

function resetFinalTest() {
    clearFinalTestState();
    pRemove('final_test_grade');
    pRemove('final_test_passed');
    pRemove('final_test_score');
    pRemove('final_test_total');
    pRemove('final_test_last_attempt');

    finalTestQuestions = [];
    finalTestAnswers = {};
    finalTestChecked = false;
    finalTestWrongIndices = [];
    finalTestCorrectCount = 0;
    finalTestFixing = false;
    window._fixWrongQuestions = null;
    window._fixAnswers = null;

    initFinalTest();
}

// ============================================================
// МИНИ-ИГРА «НАЙДИ ПАРУ»
// ============================================================
const gameBoard = document.getElementById('game-board');
const gameIntro = document.getElementById('game-intro');
const gameBoardContainer = document.getElementById('game-board-container');

let firstCard, secondCard;
let lockBoard = false;
let matchedPairs = 0;

function showGameIntro() {
    if (gameIntro) gameIntro.style.display = 'block';
    if (gameBoardContainer) gameBoardContainer.style.display = 'none';
    const factBox = document.getElementById('fact-box');
    if (factBox) {
        const randomFact = facts[Math.floor(Math.random() * facts.length)];
        factBox.innerHTML = `<strong>Знаете ли вы?</strong> ${randomFact}`;
    }
}

function startGame() {
    if (gameIntro) gameIntro.style.display = 'none';
    if (gameBoardContainer) gameBoardContainer.style.display = 'block';

    gameBoard.innerHTML = '';
    firstCard = null; secondCard = null; lockBoard = false; matchedPairs = 0;

    const shuffledPool = [...fullWordPool].sort(() => 0.5 - Math.random());
    const selectedWords = shuffledPool.slice(0, 6);
    let cardsArray = [];
    selectedWords.forEach(word => {
        cardsArray.push({ text: word.eng, id: word.eng });
        cardsArray.push({ text: word.rus, id: word.eng });
    });
    cardsArray.sort(() => 0.5 - Math.random());

    cardsArray.forEach(cardData => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.id = cardData.id;
        card.innerHTML = `<div class="card-front">?</div><div class="card-back">${cardData.text}</div>`;
        card.addEventListener('click', flipCard);
        gameBoard.appendChild(card);
    });
}

function flipCard() {
    if (lockBoard) return;
    if (this === firstCard) return;
    if (this.classList.contains('matched')) return;
    this.classList.add('flipped');
    if (!firstCard) { firstCard = this; return; }
    secondCard = this;
    checkForMatch();
}

function checkForMatch() {
    let isMatch = firstCard.dataset.id === secondCard.dataset.id;
    if (isMatch) {
        setTimeout(() => {
            firstCard.classList.add('matched');
            secondCard.classList.add('matched');
            matchedPairs++;
            resetBoard();
            if (matchedPairs === 6) setTimeout(() => { startGame(); }, 1000);
        }, 400);
    } else {
        lockBoard = true;
        setTimeout(() => {
            firstCard.classList.remove('flipped');
            secondCard.classList.remove('flipped');
            resetBoard();
        }, 1000);
    }
}

function resetBoard() {
    [firstCard, secondCard] = [null, null];
    lockBoard = false;
}

// ============================================================
// ИНИЦИАЛИЗАЦИЯ ПРИ ЗАГРУЗКЕ
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
    renderHeaderUser();
    updateLoginHints();
    renderUnitCards();
    checkFinalTestUnlock();
    if (document.getElementById('profile-page') && document.getElementById('profile-page').style.display !== 'none') {
        updateProfile();
    }
});