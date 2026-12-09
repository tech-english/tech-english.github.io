// --- НАЗВАНИЯ ЮНИТОВ ---
const unitTitles = [
    "Information technology", "Introduction to computing systems", "Inside the computer", 
    "Computing devices", "Networking", "The user interface", 
    "Word processing", "Email", "Web browsing", "Images and graphic design",
    "Databases vs. spreadsheets", "Web design vs. development", 
    "Desktop publishing", "Videoconferencing", "E-commerce"
];

// --- ДАННЫЕ ЮНИТОВ ---
const unitData = {
    1: {
        words: [
            { eng: "code", rus: "код", def: "is a set of words and signs that give instructions to a computer.", defRus: "набор слов и знаков, которые дают инструкции компьютеру." },
            { eng: "data processing", rus: "обработка данных", def: "is the act of entering, using or manipulating data with computers.", defRus: "процесс ввода, использования или обработки данных с помощью компьютеров." },
            { eng: "data", rus: "данные", def: "are numbers that can be entered into a computer.", defRus: "числа, которые можно ввести в компьютер." },
            { eng: "encoding", rus: "кодирование", def: "is the act of changing data so that no one can read it until it is changed again.", defRus: "процесс изменения данных так, чтобы никто не мог их прочитать, пока они не будут изменены обратно." },
            { eng: "hardware", rus: "аппаратное обеспечение", def: "refers to the physical parts of a computer.", defRus: "относится к физическим частям компьютера." },
            { eng: "information security", rus: "информационная безопасность", def: "is the act or process of keeping information safe and preventing others from seeing it.", defRus: "акт или процесс обеспечения безопасности информации и предотвращения доступа к ней других лиц." },
            { eng: "online", rus: "онлайн", def: "If a computer is online, it is connected to the Internet.", defRus: "если компьютер находится онлайн, он подключен к интернету." },
            { eng: "quality assurance", rus: "обеспечение качества", def: "is the act of checking products for problems.", defRus: "процесс проверки продуктов на наличие проблем." },
            { eng: "software", rus: "программное обеспечение", def: "is a program or instruction that makes a computer perform a specific task.", defRus: "программа или инструкция, которая заставляет компьютер выполнять определенную задачу." },
            { eng: "technical support", rus: "техническая поддержка", def: "is the task of helping people use and understand technology.", defRus: "задача помощи людям в использовании и понимании технологий." }
        ],
        reading: {
            title: "IT Department Restructuring",
            htmlText: `<p>DataPro Inc. is growing, and so our workload is increasing. But our IT department is not dealing with this increase effectively. So I am dividing the IT department into three sections: <strong>quality assurance</strong>, <strong>data processing</strong> and <strong>information security</strong>. The responsibilities of each section are:</p>
                <h3>Quality Assurance</h3><ul><li>Testing hardware</li><li>Providing technical support</li></ul>
                <h3>Data Processing</h3><ul><li>Writing code</li><li>Organizing data</li></ul>
                <h3>Information Security</h3><ul><li>Encoding online data transfers</li><li>Updating security software</li></ul>
                <p>These changes are not simple or easy. But smaller groups deal with tasks more efficiently than larger ones. See your supervisors for your new section assignment.</p>
                <p><em>Thomas Jenkins,<br>CEO DataPro Inc.</em></p>`,
            orderTask: { items: ["Encrypt data before sending it online", "Check the hardware for any problems", "Write the program code for the project"], correctOrder: ["Write the program code for the project", "Check the hardware for any problems", "Encrypt data before sending it online"] },
            trueFalse: [ { statement: "The IT Department is increasing.", answer: true }, { statement: "Data Processing employees now encode data.", answer: false }, { statement: "Supervisors know the employees' new assignments.", answer: true } ]
        },
        listening: {
            title: "Transfer Request", audioSrc: "audio/unit1.mp3",
            questions: [
                { type: "choice", q: "What is the employee's current section?", options: ["Information Security", "Quality Assurance", "Data Processing"], correct: 1 },
                { type: "choice", q: "What does the employee have more experience with?", options: ["Hardware", "Information security", "Data processing"], correct: 1 },
                { type: "input", q: "What does Mr. Hopkins ask the employee at the end? Complete the sentence: \"You want a ____ then?\"", correct: "transfer" }
            ]
        }
    },
    2: {
        words: [
            { eng: "cell phone", rus: "сотовый телефон", def: "is a telephone that you take with you to make calls anywhere.", defRus: "телефон, который вы берёте с собой, чтобы звонить в любом месте." },
            { eng: "computer", rus: "компьютер", def: "is an electronic device that manipulates data.", defRus: "электронное устройство, которое обрабатывает данные." },
            { eng: "desktop computer", rus: "настольный компьютер", def: "is a computer that is small enough to use at a desk, but too big to carry around.", defRus: "компьютер, который достаточно мал, чтобы использовать его за столом, но слишком велик, чтобы носить с собой." },
            { eng: "handheld PC", rus: "карманный компьютер", def: "is a computer that is smaller, slower and less powerful than a laptop and used to browse the Internet and check email.", defRus: "компьютер меньше, медленнее и менее мощный, чем ноутбук, используемый для просмотра интернета и проверки электронной почты." },
            { eng: "laptop", rus: "ноутбук", def: "is a computer that is small enough for you to carry around and use anywhere.", defRus: "компьютер, достаточно маленький, чтобы носить его с собой и использовать где угодно." },
            { eng: "mainframe", rus: "мейнфрейм", def: "is a very powerful computer that can process large amounts of data.", defRus: "очень мощный компьютер, способный обрабатывать большие объёмы данных." },
            { eng: "PDA (Personal Digital Assistant)", rus: "карманный компьютер", def: "is a small computer that is used to organize a person's schedules and information.", defRus: "небольшой компьютер, используемый для организации расписания и информации человека." },
            { eng: "server", rus: "сервер", def: "is a computer that connects many computers to hardware.", defRus: "компьютер, который подключает множество компьютеров к оборудованию." },
            { eng: "supercomputer", rus: "суперкомпьютер", def: "is a large computer that is built to process large amounts of information at a higher speed than other computers can handle.", defRus: "большой компьютер, созданный для обработки больших объёмов информации с более высокой скоростью, чем могут другие компьютеры." },
            { eng: "workstation", rus: "рабочая станция", def: "is a very fast computer that runs powerful work programs.", defRus: "очень быстрый компьютер, на котором работают мощные рабочие программы." }
        ],
        reading: {
            title: "TEI Computers",
            htmlText: `<p><strong>From:</strong> bruce.roberts@tei.com<br><strong>To:</strong> chris.carter@techmagazine.net<br><strong>Re:</strong> TEI Computers?</p>
                <p>Thanks for including TEI Inc. in your article on workplace technology. We have many types of computers at our disposal. First, all employees receive <strong>PDAs</strong> and <strong>desktop computers</strong>. But we only use those for word processing and spreadsheets. Of course, some programs are too powerful for desktops. So many employees use the faster <strong>workstations</strong>. And we do have a few <strong>laptops</strong> and <strong>handheld PCs</strong>. However, employees only use them on business trips. Most employees just answer email with their <strong>cell phones</strong>. The new <strong>server</strong> provides access to all printers. Finally, our <strong>mainframe</strong> processes our largest data files. No need for a <strong>supercomputer</strong> yet!</p>
                <p>Regards,<br>Bruce Roberts</p>`,
            orderTask: { items: ["Send a quick email reply while away from the desk", "Process the company's largest data files", "Manage a personal schedule", "Run complex, resource-intensive software"], correctOrder: ["Manage a personal schedule", "Send a quick email reply while away from the desk", "Run complex, resource-intensive software", "Process the company's largest data files"] },
            trueFalse: [ { statement: "The company has a mainframe.", answer: true }, { statement: "Employees get email on their cell phones.", answer: true }, { statement: "All employees receive desktop computers.", answer: true }, { statement: "The desktop computers are faster than the workstations.", answer: false } ]
        },
        listening: {
            title: "New Employee Orientation", audioSrc: "audio/unit2.mp3",
            questions: [
                { type: "choice", q: "Where are the laptops located?", options: ["In the new office", "In the IT department", "Next door"], correct: 1 },
                { type: "choice", q: "What does the employee need to do to use a workstation?", options: ["Buy a new computer", "Log on to the server and click 'Reserve workstation'", "Ask the IT department for a laptop"], correct: 1 },
                { type: "input", q: "What kind of programs does the professional mention? Complete the phrase: \"powerful ____\"", correct: "programs" }
            ]
        }
    },
    3: {
        words: [
            { eng: "case", rus: "корпус", def: "is an enclosure that holds the computer's components.", defRus: "корпус, в котором размещаются компоненты компьютера." },
            { eng: "expansion card", rus: "плата расширения", def: "are extra circuit boards that are used to increase the functions of a computer.", defRus: "дополнительные платы, используемые для расширения функций компьютера." },
            { eng: "fan", rus: "вентилятор", def: "moves cool air onto computer components inside the case.", defRus: "подаёт прохладный воздух на компоненты компьютера внутри корпуса." },
            { eng: "hard drive", rus: "жесткий диск", def: "stores data electronically.", defRus: "хранит данные в электронном виде." },
            { eng: "heat sink", rus: "радиатор", def: "transfers heat away from nearby components of a computer.", defRus: "отводит тепло от близлежащих компонентов компьютера." },
            { eng: "motherboard", rus: "материнская плата", def: "is a firm slotted board onto which computer circuitry is attached.", defRus: "жёсткая плата с разъёмами, к которой крепится электронная схема компьютера." },
            { eng: "power supply", rus: "блок питания", def: "delivers electricity to all parts of a computer.", defRus: "подаёт электричество ко всем частям компьютера." },
            { eng: "processor", rus: "процессор", def: "carries out the instructions of computer programs.", defRus: "выполняет инструкции компьютерных программ." },
            { eng: "RAM (Random Access Memory)", rus: "оперативная память", def: "is memory that can be quickly accessed.", defRus: "память, к которой можно быстро получить доступ." }
        ],
        reading: {
            title: "Assembly Instructions",
            htmlText: `<p><strong>The Glacier Gazette - December 17</strong></p>
                <p><strong>Assembly Instructions</strong></p>
                <p><strong>Step #1:</strong> First, gather your parts. These include a motherboard, power supply, processor, case, heat sink, fan, RAM, expansion cards, hard drive, and disk drive.</p>
                <p><strong>Step #2:</strong> Next, Attach the <strong>motherboard</strong> to the <strong>case</strong>. Then, connect the <strong>processor</strong> to the <strong>motherboard's</strong> primary socket.</p>
                <p><strong>Step #3:</strong> Attach the <strong>heat sink</strong> and cooling <strong>fan</strong> to the processor.</p>
                <p><strong>Step #4:</strong> Insert the <strong>RAM</strong> card into an open <strong>expansion memory slot</strong>. Put any <strong>expansion cards</strong> into the expansion slots.</p>
                <p><strong>Step #5:</strong> Connect your <strong>hard drive</strong> to the motherboard and <strong>power supply</strong>.</p>
                <p><strong>Step #6:</strong> Close the case and connect the power supply.</p>`,
            orderTask: { items: ["Prevent the processor from overheating", "Store data for long-term use", "Connect the main circuit board to the enclosure", "Increase the computer's capabilities with extra boards"], correctOrder: ["Connect the main circuit board to the enclosure", "Prevent the processor from overheating", "Increase the computer's capabilities with extra boards", "Store data for long-term use"] },
            trueFalse: [ { statement: "The motherboard is attached to the case.", answer: true }, { statement: "The heat sink and cooling fan are attached to the processor.", answer: true }, { statement: "The RAM card is inserted into an open memory slot.", answer: true }, { statement: "The hard drive connects to the motherboard and power supply.", answer: true } ]
        },
        listening: {
            title: "Tech Support Call", audioSrc: "audio/unit3.mp3",
            questions: [
                { type: "choice", q: "What is the customer's main problem?", options: ["The computer won't turn on.", "They need to remove an old hard drive.", "They want to buy a new motherboard."], correct: 1 },
                { type: "choice", q: "What should the customer unplug first?", options: ["The motherboard cable.", "The hard drive.", "The power supply."], correct: 2 },
                { type: "input", q: "What fastens the hard drive to the case? Complete the phrase: \"two small ____\"", correct: "screws" }
            ]
        }
    },
    4: {
        words: [
            { eng: "input device", rus: "устройство ввода", def: "is a device used to enter data into a computer.", defRus: "устройство, используемое для ввода данных в компьютер." },
            { eng: "microphone", rus: "микрофон", def: "is a device that is used to record sound.", defRus: "устройство, используемое для записи звука." },
            { eng: "monitor", rus: "монитор", def: "is a screen that displays text, video, or images.", defRus: "экран, отображающий текст, видео или изображения." },
            { eng: "mouse", rus: "мышь", def: "is a small device that is used to move the cursor and select items on a computer screen.", defRus: "небольшое устройство, используемое для перемещения курсора и выбора элементов на экране компьютера." },
            { eng: "printer", rus: "принтер", def: "is a device that is used by a computer to transfer ink onto paper.", defRus: "устройство, используемое компьютером для переноса чернил на бумагу." },
            { eng: "scanner", rus: "сканер", def: "is a device that is used for transferring printed documents and pictures into a computer system.", defRus: "устройство, используемое для переноса печатных документов и изображений в компьютерную систему." },
            { eng: "scroll wheel", rus: "колесо прокрутки", def: "is a small wheel on a mouse that is used to move through a document or web page.", defRus: "небольшое колесо на мыши, используемое для прокрутки документа или веб-страницы." },
            { eng: "touch screen", rus: "сенсорный экран", def: "is a monitor that lets users interact with the computer by touching the screen.", defRus: "монитор, который позволяет пользователям взаимодействовать с компьютером, касаясь экрана." },
            { eng: "USB (Universal Serial Bus)", rus: "USB", def: "is a commonly used type of connection or port to connect a peripheral to a computer.", defRus: "широко используемый тип соединения или порта для подключения периферийного устройства к компьютеру." }
        ],
        reading: {
            title: "Peripherals Catalog",
            htmlText: `<p><strong>COMPUTERS INTERNATIONAL MAY ISSUE - page 14</strong></p>
                <p><strong>Peripherals</strong></p>
                <p><strong>S57 Keyboard</strong><br>This <strong>input device</strong> is available in three languages. It has a <strong>USB</strong> connection.<br>$75</p>
                <p><strong>Standard Mouse</strong><br>Our <strong>mouse</strong> has a wireless connection, two buttons and a <strong>scroll wheel</strong>.<br>$64</p>
                <p><strong>Ep320 Scanner</strong><br>This <strong>scanner</strong> reads documents up to 216mm by 297mm.<br>$179</p>
                <p><strong>PR-15 Microphone</strong><br>Our <strong>microphone</strong> collects crystal clear sound.<br>$56</p>
                <p><strong>LCD Monitor</strong><br>Our LCD (Liquid Crystal Display) <strong>monitors</strong> offer crisp images, and take up little space.<br>$167</p>
                <p><strong>Prinpro 2000 Printer</strong><br>The Prinpro2000 produces color pictures and documents quickly.<br>$99</p>
                <p><strong>SoftTouch Touch Screen</strong><br>The <strong>touch screen</strong> allows input without a keyboard and is programmable for many uses.<br>$280</p>`,
            orderTask: { items: ["Output digital files as physical documents", "Digitize a paper document", "Record audio for a presentation", "Control a pointer on the screen"], correctOrder: ["Control a pointer on the screen", "Record audio for a presentation", "Digitize a paper document", "Output digital files as physical documents"] },
            trueFalse: [ { statement: "The keyboard has a wireless connection.", answer: false }, { statement: "The LCD monitor does not require a lot of room.", answer: true }, { statement: "The touch screen comes with a keyboard.", answer: false } ]
        },
        listening: {
            title: "Customer Feedback Call", audioSrc: "audio/unit4.mp3",
            questions: [
                { type: "choice", q: "What type of business does the customer have?", options: ["A school", "A restaurant", "An IT company"], correct: 1 },
                { type: "choice", q: "What does the employee suggest to speed up orders?", options: ["A new printer", "A touch screen", "A microphone"], correct: 1 },
                { type: "input", q: "What does the customer want to create for the restaurant? Complete the phrase: \"create ____\"", correct: "menus" }
            ]
        }
    },
    5: {
        words: [
            { eng: "CAT-5 (Category 5) cables", rus: "кабель витая пара", def: "are the standard cables that connect computers to networks.", defRus: "стандартные кабели, которые подключают компьютеры к сетям." },
            { eng: "configuration", rus: "конфигурация", def: "of a network is the group of settings that control how information is sent and received on a network.", defRus: "сети — группа настроек, которые управляют тем, как информация отправляется и принимается в сети." },
            { eng: "cycle", rus: "цикл", def: "To cycle a device on a network means to turn it off and then turn it on again or to unplug it from its power source.", defRus: "перезагрузить устройство в сети означает выключить его, а затем снова включить или отключить от источника питания." },
            { eng: "DHCP (Dynamic Host Configuration Protocol)", rus: "протокол динамической настройки хоста", def: "is a system for computer networks to receive IP addresses and other configuration information.", defRus: "система, с помощью которой компьютерные сети получают IP-адреса и другую информацию о конфигурации." },
            { eng: "Internet", rus: "интернет", def: "is a worldwide network of computers.", defRus: "всемирная сеть компьютеров." },
            { eng: "IP address (Internet Protocol address)", rus: "IP-адрес", def: "is a group of numbers that identify a computer on a network.", defRus: "группа чисел, которые идентифицируют компьютер в сети." },
            { eng: "LAN (local area network)", rus: "локальная сеть", def: "is a network that connects a small group of computers.", defRus: "сеть, которая соединяет небольшую группу компьютеров." },
            { eng: "network", rus: "сеть", def: "is a group of computers that are connected in order to share data or communicate.", defRus: "группа компьютеров, соединённых для обмена данными или общения." },
            { eng: "router", rus: "маршрутизатор", def: "is a device that allows more than one computer to connect to a network at the same time.", defRus: "устройство, которое позволяет более чем одному компьютеру подключаться к сети одновременно." },
            { eng: "WLAN (wireless local area network)", rus: "беспроводная локальная сеть", def: "is a network that connects computers to a network without cables.", defRus: "сеть, которая подключает компьютеры к сети без кабелей." }
        ],
        reading: {
            title: "Solutions for Networking",
            htmlText: `<p><strong>PC Tech Vol. 29, No. 3</strong></p>
                <p><strong>Solutions for Networking</strong></p>
                <p><strong>Network Troubleshooting</strong></p>
                <p>People often call IT professionals about <strong>network</strong> connection problems. But many problems are easy to fix without help. First, reconnect any loose <strong>CAT-5</strong> cable connections. Next, investigate <strong>IP address</strong> issues. This group of numbers allows communication on the <strong>Internet</strong>. Renewing your <strong>DHCP</strong> fixes most IP problems. Next, check the <strong>router</strong>. The router links <strong>LANs</strong> to the Internet. Make sure the router's <strong>configuration</strong> is correct. <strong>WLANs</strong> have other problems. Interference often blocks their wireless signals. But there is a simple solution. Just move the router away from walls and metals. Finally, <strong>cycle</strong> the network. Turn all equipment off for a full minute and then restart.</p>`,
            orderTask: { items: ["Restart the equipment to apply all changes", "Get a new identification number from the server", "Check that the device connecting to the internet is set up correctly", "Check physical wires for a poor connection"], correctOrder: ["Check physical wires for a poor connection", "Get a new identification number from the server", "Check that the device connecting to the internet is set up correctly", "Restart the equipment to apply all changes"] },
            trueFalse: [ { statement: "A computer is not functioning during a cycle.", answer: true }, { statement: "LAN routers do not work well near walls or metals.", answer: false }, { statement: "Interference impacts a router's configuration.", answer: false }, { statement: "Renewing an IP address fixes DHCP errors.", answer: false } ]
        },
        listening: {
            title: "Buying a Router", audioSrc: "audio/unit5.mp3",
            questions: [
                { type: "choice", q: "What does the customer want to buy?", options: ["A laptop", "A router", "A printer"], correct: 1 },
                { type: "choice", q: "Why does the customer choose a WLAN?", options: ["They don't have CAT-5 cables.", "Their computers are far apart.", "They don't like their present network."], correct: 1 },
                { type: "input", q: "What kind of cables does a LAN use? Complete the name: \"CAT-____ cables\"", correct: "5" }
            ]
        }
    },
    6: {
        words: [
            { eng: "desktop", rus: "рабочий стол", def: "is everything that a user sees on a computer screen.", defRus: "всё, что пользователь видит на экране компьютера." },
            { eng: "drag", rus: "перетаскивать", def: "To drag files, folders or icons is to move them around on a desktop.", defRus: "перетаскивать файлы, папки или значки означает перемещать их по рабочему столу." },
            { eng: "folder", rus: "папка", def: "holds and organizes files and documents on a computer.", defRus: "хранит и упорядочивает файлы и документы на компьютере." },
            { eng: "GUI (graphical user interface)", rus: "графический интерфейс пользователя", def: "is an operating system that uses icons to represent programs and files and allow users to access to them.", defRus: "операционная система, которая использует значки для представления программ и файлов и позволяет пользователям получать к ним доступ." },
            { eng: "icon", rus: "иконка", def: "is a picture that represents something on a computer.", defRus: "изображение, которое представляет что-либо на компьютере." },
            { eng: "maximize", rus: "развернуть", def: "To maximize a window is to make it fill an entire computer screen or desktop.", defRus: "развернуть окно означает сделать его заполняющим весь экран компьютера или рабочий стол." },
            { eng: "menu", rus: "меню", def: "is a list of options that a user can choose from on a computer.", defRus: "список опций, из которых пользователь может выбрать на компьютере." },
            { eng: "minimize", rus: "свернуть", def: "To minimize a window is to make it leave the screen without closing the window.", defRus: "свернуть окно означает убрать его с экрана, не закрывая окно." },
            { eng: "OS (operating system)", rus: "операционная система", def: "is the software that controls a computer.", defRus: "программное обеспечение, которое управляет компьютером." },
            { eng: "pointer", rus: "указатель", def: "is a small arrow that lets a user choose what to do on a computer.", defRus: "небольшая стрелка, которая позволяет пользователю выбирать, что делать на компьютере." },
            { eng: "shortcut", rus: "ярлык", def: "is an icon that has been moved to a desktop to make opening a file or program easier.", defRus: "значок, перемещённый на рабочий стол, чтобы облегчить открытие файла или программы." },
            { eng: "window", rus: "окно", def: "is a rectangle on the desktop of a computer monitor that displays a file or program. Its contents are independent of the desktop screen.", defRus: "прямоугольник на рабочем столе монитора компьютера, который отображает файл или программу. Его содержимое независимо от экрана рабочего стола." }
        ],
        reading: {
            title: "The New CCC Operating System",
            htmlText: `<p><strong>Beginner's Guide</strong></p>
                <p><strong>The New C|C|C OPERATING SYSTEM</strong></p>
                <p>Welcome to the CCC (OS). Review these key terms before starting your new system.</p>
                <p><strong>Icons:</strong> The CCC <strong>graphical user interface (GUI)</strong> uses <strong>icons</strong>. These pictograms are on the <strong>desktop</strong>. They represent files and software.</p>
                <p><strong>Pointer:</strong> Use the <strong>pointer</strong> to click on icons. This opens files or starts software. The pointer also drags files to different <strong>folders</strong>.</p>
                <p><strong>Shortcuts:</strong> <strong>Shortcuts</strong> are special icons. They are placed on the desktop, and you can click them to get to a program quickly.</p>
                <p><strong>Folders:</strong> Store your files in these icons.</p>
                <p><strong>Windows:</strong> Visual areas on a computer screen where different programs are operating.</p>
                <p><strong>Minimize:</strong> Hide <strong>windows</strong> without taking them off screen.</p>
                <p><strong>Maximize:</strong> Extend windows to the full width of the screen.</p>
                <p><strong>Menu:</strong> Each window has a <strong>menu</strong>. Click it to select a command from the list.</p>`,
            orderTask: { items: ["Expand the application to fill the screen", "Launch the program from a desktop icon", "Hide the application without exiting it", "Create a quick link to a frequently used program"], correctOrder: ["Create a quick link to a frequently used program", "Launch the program from a desktop icon", "Expand the application to fill the screen", "Hide the application without exiting it"] },
            trueFalse: [ { statement: "It comes with free software.", answer: false }, { statement: "Files have to stay in one folder.", answer: false }, { statement: "Menus contain multiple commands.", answer: true }, { statement: "Folders do not maximize or minimize.", answer: true } ]
        },
        listening: {
            title: "OS Help Line", audioSrc: "audio/unit6.mp3",
            questions: [
                { type: "choice", q: "What is the customer's problem?", options: ["The computer won't start.", "Desktop icons disappear.", "The mouse doesn't work."], correct: 1 },
                { type: "choice", q: "What does the support agent tell the customer to do first?", options: ["Right-click the CCC icon", "Save the icons to the desktop", "Add new shortcuts"], correct: 1 },
                { type: "input", q: "What does the customer need to click to find the options? Complete the phrase: \"____-click that\"", correct: "right" }
            ]
        }
    },
    7: {
        words: [
            { eng: "compatibility", rus: "совместимость", def: "is the ability of one program or file to work with a different program.", defRus: "способность одной программы или файла работать с другой программой." },
            { eng: "document", rus: "документ", def: "is a file created on a word processing program.", defRus: "файл, созданный в программе для обработки текстов." },
            { eng: "font", rus: "шрифт", def: "is the style of the typed characters on a document.", defRus: "стиль набранных символов в документе." },
            { eng: "format", rus: "формат", def: "is a file's type. Different files might not work in different programs.", defRus: "тип файла. Разные файлы могут не работать в разных программах." },
            { eng: "formatting", rus: "форматирование", def: "is the design of the words on a document.", defRus: "оформление слов в документе." },
            { eng: "layout", rus: "макет", def: "is the way that items are arranged on a document.", defRus: "способ расположения элементов в документе." },
            { eng: "macro", rus: "макрос", def: "is a short keystroke that performs a predetermined action.", defRus: "короткое нажатие клавиш, которое выполняет заранее заданное действие." },
            { eng: "spell check", rus: "проверка орфографии", def: "is a function that reviews a document for spelling errors.", defRus: "функция, которая проверяет документ на наличие орфографических ошибок." },
            { eng: "template", rus: "шаблон", def: "is blank layout for certain types of documents.", defRus: "пустой макет для определённых типов документов." },
            { eng: "word processing program", rus: "текстовый процессор", def: "People use word processing programs to write on computers.", defRus: "люди используют текстовые процессоры для набора текста на компьютерах." }
        ],
        reading: {
            title: "TypeWrite 4.0",
            htmlText: `<p><strong>WORD PROCESSING</strong></p>
                <p><strong>INTRODUCING TypeWrite 4.0</strong></p>
                <p>You need the perfect <strong>word processing program</strong>. And the new TypeWrite 4.0 is our best version yet. Write bold, striking <strong>documents</strong>. Use our many stylish <strong>fonts</strong>. Change your <strong>layout</strong> with a single click. Browse the new customizable <strong>templates</strong>. Customize toolbars for easier <strong>formatting</strong>.</p>
                <p>It's more than a new look. TypeWrite 4.0 eliminates most <strong>compatibility</strong> issues. Now dozens more file <strong>formats</strong> work with TypeWrite. And TypeWrite 4.0 allows up to 500 <strong>macros</strong>, so save time as you type! TypeWrite 4.0 also features the most accurate <strong>spell check</strong> to date.</p>
                <p><em>TypeWrite 4.0 Because your documents speak for you.</em></p>`,
            orderTask: { items: ["Automate repetitive typing tasks with a single command", "Choose a pre-made design for a new document", "Adjust the arrangement of text and images", "Run a tool to find and fix typing errors"], correctOrder: ["Choose a pre-made design for a new document", "Adjust the arrangement of text and images", "Run a tool to find and fix typing errors", "Automate repetitive typing tasks with a single command"] },
            trueFalse: [ { statement: "Macros determine the layout of a document.", answer: false }, { statement: "TypeWrite 4.0 features customizable fonts.", answer: true }, { statement: "Not all file formats work with TypeWrite 4.0.", answer: false } ]
        },
        listening: {
            title: "Format Error", audioSrc: "audio/unit7.mp3",
            questions: [
                { type: "choice", q: "What is the main problem?", options: ["The user lost a file.", "The file won't open.", "The program is too slow."], correct: 1 },
                { type: "choice", q: "Why doesn't the file open?", options: ["It's a TypeWrite file, not compatible with Typing Suite.", "The file is too large.", "The computer has a virus."], correct: 0 },
                { type: "input", q: "What file format does the IT professional suggest? Complete the extension: \".____\"", correct: "txt" }
            ]
        }
    },
    8: {
        words: [
            { eng: "attachment", rus: "вложение", def: "is a file that is sent with an email.", defRus: "файл, который отправляется вместе с электронным письмом." },
            { eng: "domain name", rus: "доменное имя", def: "is a set of words and letters that identify a company or address on the Internet.", defRus: "набор слов и букв, которые идентифицируют компанию или адрес в интернете." },
            { eng: "email address", rus: "адрес электронной почты", def: "is a location to which electronic messages can be delivered.", defRus: "место, куда могут доставляться электронные сообщения." },
            { eng: "email client", rus: "почтовый клиент", def: "is a program that receives, sends and stores email on a computer.", defRus: "программа, которая принимает, отправляет и хранит электронную почту на компьютере." },
            { eng: "ISP (Internet Service Provider)", rus: "интернет-провайдер", def: "is a company that gives its customers access to the Internet, email addresses and data storage.", defRus: "компания, которая предоставляет своим клиентам доступ к интернету, адреса электронной почты и хранение данных." },
            { eng: "password", rus: "пароль", def: "is a set of letters and/or numbers that allow someone to use or access something on a computer.", defRus: "набор букв и/или цифр, который позволяет кому-либо использовать или получать доступ к чему-либо на компьютере." },
            { eng: "POP3 (Post Office Protocol)", rus: "POP3", def: "is a method that allows computer users to receive email from a server.", defRus: "метод, который позволяет пользователям компьютеров получать электронную почту с сервера." },
            { eng: "SMTP (Simple Mail Transfer Protocol)", rus: "SMTP-сервер", def: "is a method that allows computer users to send emails to other users.", defRus: "метод, который позволяет пользователям компьютеров отправлять электронные письма другим пользователям." },
            { eng: "username", rus: "имя пользователя", def: "is a name or code that identifies a person on a computer and allows that person to access his or her files.", defRus: "имя или код, которые идентифицируют человека на компьютере и позволяют ему получить доступ к своим файлам." },
            { eng: "webmail", rus: "веб-почта", def: "is an email service that people access through a web browser, and which sends and receives email but does not store it on computers.", defRus: "служба электронной почты, к которой люди получают доступ через веб-браузер и которая отправляет и принимает почту, но не хранит её на компьютерах." }
        ],
        reading: {
            title: "Email Instructions",
            htmlText: `<p><strong>Instructions</strong></p>
                <p><strong>T•B•BROWN Inc. for New Employee Email Accounts</strong></p>
                <p>Welcome to T.B. Brown Industries. Please create your company email account immediately. Follow these steps:</p>
                <ol>
                    <li>Open our <strong>email client</strong> software. It sends and receives emails. It also stores them on your computer.</li>
                    <li>Click "Add account".</li>
                    <li>Enter your new <strong>email address</strong>. Use your first and last name with our <strong>domain name</strong> (firstname.lastname@tbbrowninc.com).</li>
                    <li>Enter our <strong>POP3</strong> server for incoming email: pop.quicktel.net.</li>
                    <li>Enter our <strong>SMTP</strong> server for outgoing email: smtp.quicktel.net.</li>
                    <li>Enter your <strong>Username</strong> and <strong>Password</strong>.</li>
                </ol>
                <p>Our <strong>ISP</strong> provides one account per employee. It is for company communications and <strong>attachments</strong> only. Use a <strong>webmail</strong> provider for personal email.</p>`,
            orderTask: { items: ["Configure the outgoing mail protocol", "Download and install the mail program", "Set up the incoming mail protocol", "Create a unique login name and security code"], correctOrder: ["Download and install the mail program", "Create a unique login name and security code", "Set up the incoming mail protocol", "Configure the outgoing mail protocol"] },
            trueFalse: [ { statement: "The company uses a POP3 server to receive email.", answer: true }, { statement: "The company provides webmail for all employees.", answer: false }, { statement: "All employees have multiple company email accounts.", answer: false } ]
        },
        listening: {
            title: "Email Troubleshooting", audioSrc: "audio/unit8.mp3",
            questions: [
                { type: "choice", q: "What is the customer's problem?", options: ["They can't send emails.", "They are not receiving mail.", "They forgot their password."], correct: 1 },
                { type: "choice", q: "What type of account does the customer use?", options: ["A webmail account", "An email client", "A POP3 server"], correct: 1 },
                { type: "input", q: "What is the correct server name? Complete the address: \"POP.QuickTel.____\"", correct: "net" }
            ]
        }
    },
    9: {
        words: [
            { eng: "HTML (Hypertext Markup Language)", rus: "HTML", def: "is a computer language that is used to construct web sites on the Internet.", defRus: "компьютерный язык, используемый для создания веб-сайтов в интернете." },
            { eng: "http", rus: "http", def: "is a part of an Internet address that allows a computer to connect to the site.", defRus: "часть интернет-адреса, которая позволяет компьютеру подключаться к сайту." },
            { eng: "hyperlink", rus: "гиперссылка", def: "is a word or image on a web page that you can click on to go to a different web page.", defRus: "слово или изображение на веб-странице, по которому можно щёлкнуть, чтобы перейти на другую веб-страницу." },
            { eng: "meta tag", rus: "мета-тег", def: "is text that is used in the codes of a web page to provide information about the site to search engines.", defRus: "текст, используемый в кодах веб-страницы для предоставления поисковым системам информации о сайте." },
            { eng: "search engine", rus: "поисковая система", def: "is a computer program that allows people to search for particular information, products, etc. on the Internet.", defRus: "компьютерная программа, которая позволяет людям искать определённую информацию, товары и т.п. в интернете." },
            { eng: "URL (Uniform Resource Locator)", rus: "унифицированный указатель ресурса", def: "is the text and symbols that form a web address.", defRus: "текст и символы, которые образуют веб-адрес." },
            { eng: "web browser", rus: "веб-браузер", def: "is a computer program that allows people to look at web pages on the Internet.", defRus: "компьютерная программа, которая позволяет людям просматривать веб-страницы в интернете." },
            { eng: "web host", rus: "веб-хостинг", def: "is a company that provides the space for a web site on the Internet.", defRus: "компания, которая предоставляет место для веб-сайта в интернете." },
            { eng: "web site", rus: "веб-сайт", def: "is a collection of related pages on the Internet that contains information, pictures, etc. and is usually published by a person, group, or company.", defRus: "набор связанных страниц в интернете, содержащих информацию, изображения и т.п., обычно публикуемый человеком, группой или компанией." },
            { eng: "www (World Wide Web)", rus: "www", def: "is the system of web pages, information, pictures, etc. that is available on the Internet.", defRus: "система веб-страниц, информации, изображений и т.п., доступная в интернете." }
        ],
        reading: {
            title: "IT Department Notice",
            htmlText: `<p><strong>T•B•BROWN Inc.</strong></p>
                <p><strong>INFORMATION TECHNOLOGY DEPARTMENT</strong></p>
                <p><strong>To:</strong> All Employees of T.B. Brown Incorporation<br>
                <strong>From:</strong> IT Department</p>
                <p>Please be aware of these changes to the company <strong>web site</strong>.</p>
                <p>The new <strong>URL</strong> is http://tbbrownincorp.com.</p>
                <p>The site has a new <strong>web host</strong>. The new host supports higher traffic to the site. The site also loads quicker.</p>
                <p>The site has new <strong>HTML</strong> codes. They include several additional <strong>meta tags</strong>. Our site now receives more traffic from <strong>search engines</strong>.</p>
                <p>All <strong>web browsers</strong> now support our graphics. The <strong>hyperlinks</strong> open new pages. Customers do not navigate away from the original page.</p>
                <p>We expect increased sales on the <strong>www</strong> as a result of these changes.</p>`,
            orderTask: { items: ["Add hidden keywords so search engines can find the page", "Write the underlying code for the page structure", "Pay a company to put the files on a server", "Users view the page in their browser"], correctOrder: ["Write the underlying code for the page structure", "Add hidden keywords so search engines can find the page", "Pay a company to put the files on a server", "Users view the page in their browser"] },
            trueFalse: [ { statement: "T.B. Brown Inc. now has a different URL.", answer: true }, { statement: "The hyperlinks navigate away from the original page.", answer: false }, { statement: "The web site now has fewer meta tags.", answer: false } ]
        },
        listening: {
            title: "Meta Tags", audioSrc: "audio/unit9.mp3",
            questions: [
                { type: "choice", q: "What is Susan's question about?", options: ["The new website design", "Meta tags", "The sales department"], correct: 1 },
                { type: "choice", q: "What do meta tags do?", options: ["They make the site look better.", "They help the site rank higher in search engines.", "They increase the number of pages."], correct: 1 },
                { type: "input", q: "What do customers click on first? Complete the phrase: \"our ____\"", correct: "hyperlink" }
            ]
        }
    },
    10: {
        words: [
            { eng: "contrast", rus: "контраст", def: "is the amount of difference between the dark areas and light areas of an image.", defRus: "степень различия между тёмными и светлыми областями изображения." },
            { eng: "crop", rus: "обрезка", def: "To crop is to cut off unwanted parts of an image.", defRus: "обрезать — значит отсечь ненужные части изображения." },
            { eng: "exposure", rus: "экспозиция", def: "is the length of time film is open to light when taking a picture.", defRus: "время, в течение которого плёнка открыта для света при съёмке." },
            { eng: "graphic editing program", rus: "графический редактор", def: "is a computer program that lets you change different aspects of an image.", defRus: "компьютерная программа, позволяющая изменять различные аспекты изображения." },
            { eng: "graphics", rus: "графика", def: "are images on a computer, in a book or magazine, etc.", defRus: "изображения на компьютере, в книге или журнале и т.п." },
            { eng: "JPEG (Joint Photographic Experts Group)", rus: "JPEG", def: "is a kind of computer file used to store pictures on a computer.", defRus: "разновидность компьютерного файла, используемая для хранения изображений на компьютере." },
            { eng: "pixel", rus: "пиксель", def: "is one of the small dots that make up an image on a computer or television screen.", defRus: "одна из маленьких точек, из которых состоит изображение на экране компьютера или телевизора." },
            { eng: "resize", rus: "изменение размера", def: "To resize is to make an image on a computer bigger or smaller.", defRus: "изменить размер — значит сделать изображение на компьютере больше или меньше." },
            { eng: "resolution", rus: "разрешение", def: "is the ability of a computer or camera to produce a clear and detailed image.", defRus: "способность компьютера или камеры создавать чёткое и детализированное изображение." },
            { eng: "tint", rus: "оттенок", def: "is a small amount of a color in something.", defRus: "небольшое количество цвета в чём-либо." }
        ],
        reading: {
            title: "Graphic Arts Magazine",
            htmlText: `<p><strong>graphic arts PAGE 34 NOVEMBER ISSUE</strong></p>
                <p>Nowadays, anyone can edit <strong>graphics</strong>. But new users encounter many difficulties. Here are some common problems and solutions:</p>
                <p><strong>Problem:</strong> The image is dark or has a strange <strong>tint</strong>.<br>
                <strong>Cause:</strong> Poor <strong>exposure</strong> or bad lighting.<br>
                <strong>Solution:</strong> Adjust the <strong>contrast</strong> using a <strong>graphic editing program</strong>.</p>
                <p><strong>Problem:</strong> There is white space around the image.<br>
                <strong>Solution:</strong> <strong>Crop</strong> the picture. This removes unnecessary parts.</p>
                <p><strong>Problem:</strong> The photograph is blurry.<br>
                <strong>Cause:</strong> Low <strong>resolution</strong>.<br>
                <strong>Solution:</strong> Increase the number of <strong>pixels</strong> in the image. This makes it sharper. Or <strong>resize</strong> the picture and make it smaller. Also, save the photo as a <strong>JPEG</strong> file. This format creates high quality photographs.</p>`,
            orderTask: { items: ["Remove unwanted borders from the edges", "Fix a picture that is too dark", "Make a picture less blurry by adding more detail", "Save the final image in a high-quality format"], correctOrder: ["Fix a picture that is too dark", "Remove unwanted borders from the edges", "Make a picture less blurry by adding more detail", "Save the final image in a high-quality format"] },
            trueFalse: [ { statement: "Cropping a picture fixes poor exposure.", answer: false }, { statement: "An editing program lets you change aspects of a picture.", answer: true }, { statement: "Saving photos as JPEGs will keep them from being too blurry.", answer: false } ]
        },
        listening: {
            title: "Picture Perfect Support", audioSrc: "audio/unit10.mp3",
            questions: [
                { type: "choice", q: "What is the customer's problem?", options: ["The picture is too dark.", "The picture is too small.", "The picture won't open."], correct: 0 },
                { type: "choice", q: "Where can the customer find the Contrast controls?", options: ["In the Edit menu", "In the File menu", "In the View menu"], correct: 0 },
                { type: "input", q: "What should the customer increase to lighten the picture?", correct: "contrast" }
            ]
        }
    },
    11: {
        words: [
            { eng: "cell", rus: "ячейка", def: "is a unit of a spreadsheet that holds a piece of information.", defRus: "единица электронной таблицы, содержащая часть информации." },
            { eng: "database field (field)", rus: "поле базы данных", def: "is a category in a database that holds a particular type of information.", defRus: "категория в базе данных, содержащая определённый тип информации." },
            { eng: "database", rus: "база данных", def: "is a large group of data organized in a computer system. It allows you to search and find information easily.", defRus: "большая группа данных, организованных в компьютерной системе. Она позволяет легко искать и находить информацию." },
            { eng: "formula", rus: "формула", def: "is any mathematical calculation that you perform in a spreadsheet.", defRus: "любое математическое вычисление, которое вы выполняете в электронной таблице." },
            { eng: "function", rus: "функция", def: "is a mathematical instruction that performs a specific calculation in a spreadsheet, such as adding a set of values.", defRus: "математическая инструкция, которая выполняет определённое вычисление в электронной таблице, например сложение набора значений." },
            { eng: "operator", rus: "оператор", def: "is a symbol in a formula that performs a particular calculation, such as a plus sign (+).", defRus: "символ в формуле, который выполняет определённое вычисление, например знак плюс (+)." },
            { eng: "query", rus: "запрос", def: "is a search that locates all information of a specific type in a database.", defRus: "поиск, который находит всю информацию определённого типа в базе данных." },
            { eng: "sort", rus: "сортировка", def: "To sort is to arrange the information in a database in a specific way.", defRus: "сортировать — значит располагать информацию в базе данных определённым образом." },
            { eng: "spreadsheet", rus: "электронная таблица", def: "is a computer program that organizes information and performs calculations.", defRus: "компьютерная программа, которая организует информацию и выполняет вычисления." },
            { eng: "table", rus: "таблица", def: "is a single collection or arrangement of information in a database.", defRus: "единый набор или расположение информации в базе данных." },
            { eng: "worksheet", rus: "рабочий лист", def: "is a single page of a spreadsheet.", defRus: "одна страница электронной таблицы." }
        ],
        reading: {
            title: "Spreadsheets vs Database",
            htmlText: `<p><strong>T•B•BROWN Inc.</strong></p>
                <p><strong>INFORMATION TECHNOLOGY DEPARTMENT</strong></p>
                <p><strong>From:</strong> IT Department<br><strong>To:</strong> All Users<br><strong>Re:</strong> Spreadsheets vs Database</p>
                <p>Currently, many employees use <strong>spreadsheets</strong> incorrectly. They are not for data storage. Please review the following guidelines.</p>
                <p>Use our <strong>database</strong> program to:<br>
                Organize and <strong>sort</strong> large amounts of data regarding clients. Enter the client names and addresses into the <strong>database fields</strong>. Perform complex <strong>queries</strong>. Search multiple <strong>tables</strong> for client information.</p>
                <p>Use our <strong>spreadsheet</strong> program to:<br>
                Perform calculations about cost and revenue. Create <strong>formulas</strong> using different <strong>functions</strong> and <strong>operators</strong>. Use this to analyze sales data. Create graphs and charts that show profits. Use the data in the <strong>cells</strong> of a <strong>worksheet</strong> to create these charts.</p>`,
            orderTask: { items: ["Find a specific customer's contact details", "Input numbers to calculate total revenue", "Create a visual chart showing monthly profits", "Apply a math rule to add up a column of numbers"], correctOrder: ["Find a specific customer's contact details", "Input numbers to calculate total revenue", "Apply a math rule to add up a column of numbers", "Create a visual chart showing monthly profits"] },
            trueFalse: [ { statement: "Sam is using a database program.", answer: false }, { statement: "Rachel tells Sam to perform a query.", answer: false }, { statement: "Sam enters a formula that calculates profits.", answer: true } ]
        },
        listening: {
            title: "Spreadsheet Help", audioSrc: "audio/unit11.mp3",
            questions: [
                { type: "choice", q: "What program does Sam need help with?", options: ["A database program", "A spreadsheet program", "A word processing program"], correct: 1 },
                { type: "choice", q: "What does Sam need to do?", options: ["Calculate estimated profits", "Create a new database", "Fix a broken computer"], correct: 0 },
                { type: "input", q: "What does Rachel tell Sam to type into the top cell?", correct: "formula" }
            ]
        }
    },
    12: {
        words: [
            { eng: "appearance", rus: "внешний вид", def: "is the way a web page looks.", defRus: "то, как выглядит веб-страница." },
            { eng: "coding", rus: "программирование", def: "is the programming language that makes up a website.", defRus: "язык программирования, из которого состоит веб-сайт." },
            { eng: "content", rus: "контент", def: "is the material on a web page, including text and graphics.", defRus: "материал на веб-странице, включая текст и графику." },
            { eng: "CSS (cascading style sheets)", rus: "каскадные таблицы стилей", def: "is a simple language that decides how a web page looks.", defRus: "простой язык, который определяет, как выглядит веб-страница." },
            { eng: "functionality", rus: "функциональность", def: "is the ability of different elements of a website to work together.", defRus: "способность различных элементов веб-сайта работать вместе." },
            { eng: "navigation", rus: "навигация", def: "is the act of using and finding things on a website.", defRus: "процесс использования и поиска вещей на веб-сайте." },
            { eng: "usability", rus: "юзабилити", def: "is how easy it is for a person to use a website.", defRus: "то, насколько легко человеку использовать веб-сайт." },
            { eng: "visibility", rus: "видимость", def: "is how easily people find a website using search engines, based on how many other websites link to it.", defRus: "то, насколько легко люди находят веб-сайт с помощью поисковых систем, в зависимости от того, сколько других сайтов ссылаются на него." },
            { eng: "web design", rus: "веб-дизайн", def: "is the act or practice of determining how a website looks.", defRus: "деятельность или практика определения того, как выглядит веб-сайт." },
            { eng: "web development", rus: "веб-разработка", def: "is the act or practice of determining how a website works.", defRus: "деятельность или практика определения того, как работает веб-сайт." }
        ],
        reading: {
            title: "Spring Professional Development",
            htmlText: `<p><strong>Now Offering!</strong></p>
                <p><strong>Spring Professional Development Courses</strong></p>
                <p><strong>Website Review SOLUTIONS</strong></p>
                <p>Website Review Solutions now offers two spring classes. These classes focus on creating websites.</p>
                <p><strong>Web Development:</strong> Learn how to make a simple website. Create <strong>coding</strong> to build sites. Explore ways to expand <strong>functionality</strong>. Discuss improving <strong>navigation</strong> and <strong>usability</strong>. Learn ways to increase a website's <strong>visibility</strong>.</p>
                <p><strong>Web Design:</strong> Learn how to change a website's <strong>appearance</strong>. Use <strong>CSS</strong> to change a website's style. Compare the effect of different fonts and colors. Create attractive <strong>content</strong> to catch a user's attention.</p>
                <p>E-mail Mary Shelton at mshelton@wrsolutions.com to register for classes.</p>`,
            orderTask: { items: ["Choose fonts and colors for a new site", "Ensure users can easily move from page to page", "Write the underlying code for the website", "Make sure the site ranks high in search engines"], correctOrder: ["Write the underlying code for the website", "Ensure users can easily move from page to page", "Choose fonts and colors for a new site", "Make sure the site ranks high in search engines"] },
            trueFalse: [ { statement: "Attending the class is mandatory.", answer: false }, { statement: "The first class addresses functionality.", answer: true }, { statement: "It focuses on improving a site's visual element.", answer: true }, { statement: "Its registration fee is less than the Web Development class.", answer: false } ]
        },
        listening: {
            title: "CSS Questions", audioSrc: "audio/unit12.mp3",
            questions: [
                { type: "choice", q: "What does the student have a question about?", options: ["HTML", "CSS", "Web development"], correct: 1 },
                { type: "choice", q: "What happens when you change the stylesheet?", options: ["The content changes.", "The appearance changes but the content doesn't.", "Nothing happens."], correct: 1 },
                { type: "input", q: "What stays the same when the stylesheet changes?", correct: "content" }
            ]
        }
    },
    13: {
        words: [
            { eng: "clip art", rus: "клипарт", def: "is electronic artwork that can be used in publications.", defRus: "электронная графика, которую можно использовать в публикациях." },
            { eng: "comprehensive layout", rus: "полный макет", def: "is a nearly complete version of a publication.", defRus: "почти законченная версия публикации." },
            { eng: "design", rus: "дизайн", def: "is the art of planning how something will look.", defRus: "искусство планировать, как что-то будет выглядеть." },
            { eng: "desktop publishing software", rus: "программа для настольного издательства", def: "is a computer program that is used to make page layouts.", defRus: "компьютерная программа, используемая для создания макетов страниц." },
            { eng: "desktop publishing", rus: "настольное издательство", def: "is art of using computers to design finished, printable documents.", defRus: "искусство использования компьютеров для создания готовых, пригодных для печати документов." },
            { eng: "electronic page", rus: "электронные страницы", def: "is a computerized version of a piece of paper.", defRus: "компьютеризированная версия листа бумаги." },
            { eng: "electronic paper", rus: "электронная бумага", def: "is a special digital screen that can be read like paper.", defRus: "специальный цифровой экран, который можно читать как бумагу." },
            { eng: "electrostatic printing", rus: "электростатическая печать", def: "is a method that uses the forces of electricity to print.", defRus: "метод, использующий силы электричества для печати." },
            { eng: "graphic communications", rus: "графические коммуникации", def: "is the study of sending and receiving visual messages.", defRus: "изучение отправки и получения визуальных сообщений." },
            { eng: "offset lithography", rus: "офсетная литография", def: "is a common form of printing.", defRus: "распространённая форма печати." },
            { eng: "page layout", rus: "макет страницы", def: "is the process of arranging text and graphics on a page.", defRus: "процесс размещения текста и графики на странице." }
        ],
        reading: {
            title: "Golden Prairie Publishing",
            htmlText: `<p><strong>TOP-QUALITY RECRUITS</strong></p>
                <p><strong>Golden Prairie Publishing</strong></p>
                <p><strong>Now Hiring: Desktop Publishing Specialist</strong></p>
                <p>Golden Prairie Publishing is hiring a Desktop Publishing Specialist. Qualifications/Skills must include:</p>
                <ul>
                    <li>2+ years work in the field. Position requires college degree.</li>
                    <li>Experience with <strong>desktop publishing software</strong>.</li>
                    <li>A background in <strong>graphic communications</strong> and <strong>design</strong>.</li>
                    <li>Skill to create <strong>electronic pages</strong> for print.</li>
                    <li>Using text and <strong>clip art</strong> to make expert <strong>page layouts</strong>.</li>
                    <li>Planning skills. Ability to turn a first sketch into a <strong>comprehensive layout</strong>.</li>
                    <li>Experience working with <strong>electronic paper</strong>.</li>
                    <li>Familiarity with <strong>offset lithography</strong> or <strong>electrostatic printing</strong> methods, but not essential as full training will be given.</li>
                </ul>
                <p>To apply, send a cover letter and résumé to hr.exec@gldprairiepublishing.com</p>`,
            orderTask: { items: ["Produce a finalized version of the document ready for print", "Create a basic drawing of the document's structure", "Insert images and text into the design", "Choose the printing method to reproduce the document"], correctOrder: ["Create a basic drawing of the document's structure", "Insert images and text into the design", "Produce a finalized version of the document ready for print", "Choose the printing method to reproduce the document"] },
            trueFalse: [ { statement: "The candidate works with electronic paper.", answer: true }, { statement: "The candidate must have a college degree.", answer: true }, { statement: "The candidate creates layouts.", answer: true } ]
        },
        listening: {
            title: "Job Interview", audioSrc: "audio/unit13.mp3",
            questions: [
                { type: "choice", q: "What is the candidate's degree in?", options: ["Graphic Communications", "Computer Science", "Desktop Publishing"], correct: 0 },
                { type: "choice", q: "What does the candidate create by combining text and graphics?", options: ["Electronic pages", "PowerPoint presentations", "Video games"], correct: 0 },
                { type: "input", q: "What does the candidate think is the future of publishing? Complete the phrase: \"electronic ____\"", correct: "paper" }
            ]
        }
    },
    14: {
        words: [
            { eng: "bandwidth", rus: "пропускная способность", def: "is a measurement of the amount of information that a computer network can send or receive. High bandwidth allows images and websites to load quickly on the Internet.", defRus: "измерение количества информации, которое компьютерная сеть может отправить или получить. Высокая пропускная способность позволяет изображениям и веб-сайтам быстро загружаться в интернете." },
            { eng: "dedicated system", rus: "выделенная система", def: "includes all the necessary components of videoconferencing together as a set.", defRus: "включает в себя все необходимые компоненты видеоконференцсвязи вместе как единый набор." },
            { eng: "document sharing", rus: "совместное использование документов", def: "is a feature of some videoconferencing systems. It allows everyone participating in the videoconference to look at and edit the same document.", defRus: "функция некоторых систем видеоконференцсвязи. Она позволяет всем участникам видеоконференции просматривать и редактировать один и тот же документ." },
            { eng: "echo-cancellation", rus: "эхоподавление", def: "is a process that reduces the amount of echo heard by participants of a videoconference.", defRus: "процесс, который уменьшает количество эха, слышимого участниками видеоконференции." },
            { eng: "monitor", rus: "монитор", def: "is a screen that displays text, video, or images.", defRus: "экран, отображающий текст, видео или изображения." },
            { eng: "multipoint videoconference", rus: "многоточечная видеоконференция", def: "is a videoconference among people in three or more different locations.", defRus: "видеоконференция между людьми в трёх или более разных местах." },
            { eng: "video bridge", rus: "видеомост", def: "is a device that allows you to hold multipoint videoconferences. It connects calls from several different locations.", defRus: "устройство, которое позволяет проводить многоточечные видеоконференции. Оно соединяет вызовы из нескольких разных мест." },
            { eng: "videoconferencing", rus: "видеоконференция", def: "is a meeting or conversation between two or more people in different locations using computer technology.", defRus: "встреча или разговор между двумя или более людьми в разных местах с использованием компьютерных технологий." },
            { eng: "webcam", rus: "веб-камера", def: "is a small camera that connects to a computer. It broadcasts sound and video on the Internet.", defRus: "небольшая камера, которая подключается к компьютеру. Она транслирует звук и видео в интернете." }
        ],
        reading: {
            title: "Purchase Request",
            htmlText: `<p><strong>From:</strong> Chuck Roberts<br><strong>To:</strong> Brad Smith<br><strong>Subject:</strong> Purchase Request</p>
                <p>Mr. Smith,</p>
                <p>At present, we travel a lot to meet with our business partners. I propose that we use <strong>videoconferencing</strong> instead. It saves time and reduces costs. We only need a <strong>webcam</strong> to do basic videoconferencing. However, a <strong>dedicated system</strong> is even better. It allows us to do <strong>multipoint videoconferences</strong>. And it supports <strong>document sharing</strong>. It also has an <strong>echo-cancellation</strong> feature.</p>
                <p>The system comes with a camera and TV <strong>monitor</strong>. It also comes with a codec, but we need to order a <strong>video bridge</strong> separately. We also need to make sure we have high <strong>bandwidth</strong> Internet access.</p>
                <p>Still, it offers big savings. Let me know your thoughts.</p>
                <p>Chuck Roberts</p>`,
            orderTask: { items: ["Install a video bridge to connect multiple locations", "Connect a webcam for a basic one-on-one call", "Ensure there is a fast internet connection", "Set up a dedicated system with a TV monitor"], correctOrder: ["Connect a webcam for a basic one-on-one call", "Set up a dedicated system with a TV monitor", "Ensure there is a fast internet connection", "Install a video bridge to connect multiple locations"] },
            trueFalse: [ { statement: "Videoconferencing reduces traveling time and cost.", answer: true }, { statement: "The dedicated system comes with a video bridge.", answer: false }, { statement: "Videoconferencing works best with low bandwidth Internet access.", answer: false } ]
        },
        listening: {
            title: "Ordering a System", audioSrc: "audio/unit14.mp3",
            questions: [
                { type: "choice", q: "What does the customer want to purchase?", options: ["A dedicated system for videoconferencing", "A video bridge", "A TV monitor"], correct: 0 },
                { type: "choice", q: "How many TV monitors does the customer decide to get?", options: ["One", "Two", "Three"], correct: 1 },
                { type: "input", q: "What needs to be ordered separately? Complete the phrase: \"a video ____\"", correct: "bridge" }
            ]
        }
    },
    15: {
        words: [
            { eng: "affiliate", rus: "партнер", def: "is a person or business that directs Internet traffic to a business's website in exchange for a percentage of sales.", defRus: "человек или бизнес, который направляет интернет-трафик на веб-сайт компании в обмен на процент от продаж." },
            { eng: "banner", rus: "баннер", def: "is a rectangular graphic on a website that advertises a business.", defRus: "прямоугольная графика на веб-сайте, которая рекламирует бизнес." },
            { eng: "brick and mortar", rus: "традиционный магазин", def: "is a business that operates in a physical location instead of online.", defRus: "бизнес, который работает в физическом месте, а не в интернете." },
            { eng: "certificate authority", rus: "центр сертификации", def: "creates, offers and verifies reliable digital certificates.", defRus: "создаёт, предлагает и проверяет надёжные цифровые сертификаты." },
            { eng: "digital certificate", rus: "цифровой сертификат", def: "is an electronic document that proves an online business or person is who that business or person claims to be.", defRus: "электронный документ, который подтверждает, что онлайн-бизнес или человек является тем, кем он себя заявляет." },
            { eng: "e-commerce", rus: "электронная коммерция", def: "is the purchase or sale of items on the Internet.", defRus: "покупка или продажа товаров в интернете." },
            { eng: "FAQs (Frequently Asked Questions)", rus: "часто задаваемые вопросы", def: "are a set of questions and answers that are provided on a website to provide users with information that users commonly want to know.", defRus: "набор вопросов и ответов, которые предоставляются на веб-сайте, чтобы дать пользователям информацию, которую они обычно хотят знать." },
            { eng: "shopping cart", rus: "корзина покупок", def: "is a part of an online store that displays items that a consumer has selected for purchase, but has not yet paid for.", defRus: "часть интернет-магазина, которая отображает товары, выбранные потребителем для покупки, но ещё не оплаченные." },
            { eng: "traffic", rus: "трафик", def: "is the total number of users that go to and view a website in a certain amount of time.", defRus: "общее количество пользователей, которые заходят и просматривают веб-сайт за определённое время." }
        ],
        reading: {
            title: "Lowest Price Affiliate Program",
            htmlText: `<p><strong>From:</strong> johnson.mark@bargainequipment.com<br><strong>To:</strong> amanda.jackson@marketing.tfcgaming.com<br><strong>Subject:</strong> Lowest Price Affiliate Program</p>
                <p>Dear Miss. Jackson,</p>
                <p>Our advertising at <strong>brick and mortar</strong> gaming shops is not producing video game equipment sales. Those consumers are much more active in <strong>e-commerce</strong>. So, we at BargainEquipment.com want TFC Gaming to become an <strong>affiliate</strong>. Our program works in the following manner. You display our <strong>banner</strong> when customers view their <strong>shopping cart</strong>. This directs <strong>traffic</strong> our way. TFC Gaming earns a percentage of sales from that traffic. We pay a smaller percentage for increases in page views without sales.</p>
                <p>Our <strong>FAQs</strong> explain that affiliates are not responsible for our products. We do ask that affiliates obtain a <strong>digital certificate</strong> with our preferred <strong>certificate authority</strong>.</p>
                <p>Contact me with any questions.<br>Regards,<br>Mark Johnson<br>Marketing Director, BargainEquipment.com</p>`,
            orderTask: { items: ["A user adds an item to their online basket", "The user clicks the ad and visits the partner's site", "The partner earns a commission from the sale", "The user decides to buy the item"], correctOrder: ["A user adds an item to their online basket", "The user clicks the ad and visits the partner's site", "The user decides to buy the item", "The partner earns a commission from the sale"] },
            trueFalse: [ { statement: "BargainEquipment.com has a brick and mortar shop.", answer: true }, { statement: "TFC Gaming is an affiliate of BargainEquipment.com.", answer: false }, { statement: "Affiliates earn a percentage of sales for increases in page views.", answer: false } ]
        },
        listening: {
            title: "E-commerce System", audioSrc: "audio/unit15.mp3",
            questions: [
                { type: "choice", q: "What is the main topic of the conversation?", options: ["Raising sales", "Calculating profits", "Payment percentages"], correct: 2 },
                { type: "choice", q: "What do affiliates earn for an increase in page views?", options: ["2%", "0.5%", "5%"], correct: 1 },
                { type: "input", q: "What do affiliates get 2% of? Complete the phrase: \"the total ____\"", correct: "profit" }
            ]
        }
    }
};

// --- БАЗА СЛОВ ДЛЯ ИГРЫ ---
const fullWordPool = [
    { eng: "code", rus: "код" }, { eng: "data processing", rus: "обработка данных" },
    { eng: "data", rus: "данные" }, { eng: "encoding", rus: "кодирование" },
    { eng: "hardware", rus: "аппаратное обеспечение" }, { eng: "information security", rus: "информационная безопасность" },
    { eng: "online", rus: "онлайн" }, { eng: "quality assurance", rus: "обеспечение качества" },
    { eng: "software", rus: "программное обеспечение" }, { eng: "technical support", rus: "техническая поддержка" },
    { eng: "cell phone", rus: "сотовый телефон" }, { eng: "computer", rus: "компьютер" },
    { eng: "desktop computer", rus: "настольный компьютер" }, { eng: "handheld PC", rus: "карманный компьютер" },
    { eng: "laptop", rus: "ноутбук" }, { eng: "mainframe", rus: "мейнфрейм" },
    { eng: "PDA (Personal Digital Assistant)", rus: "карманный компьютер" }, { eng: "server", rus: "сервер" },
    { eng: "supercomputer", rus: "суперкомпьютер" }, { eng: "workstation", rus: "рабочая станция" },
    { eng: "case", rus: "корпус" }, { eng: "expansion card", rus: "плата расширения" },
    { eng: "fan", rus: "вентилятор" }, { eng: "hard drive", rus: "жесткий диск" },
    { eng: "heat sink", rus: "радиатор" }, { eng: "motherboard", rus: "материнская плата" },
    { eng: "power supply", rus: "блок питания" }, { eng: "processor", rus: "процессор" },
    { eng: "RAM (Random Access Memory)", rus: "оперативная память" }, { eng: "input device", rus: "устройство ввода" },
    { eng: "microphone", rus: "микрофон" }, { eng: "monitor", rus: "монитор" },
    { eng: "mouse", rus: "мышь" }, { eng: "printer", rus: "принтер" },
    { eng: "scanner", rus: "сканер" }, { eng: "scroll wheel", rus: "колесо прокрутки" },
    { eng: "touch screen", rus: "сенсорный экран" }, { eng: "USB (Universal Serial Bus)", rus: "USB" },
    { eng: "CAT-5 (Category 5) cables", rus: "кабель витая пара" }, { eng: "configuration", rus: "конфигурация" },
    { eng: "cycle", rus: "цикл" }, { eng: "DHCP (Dynamic Host Configuration Protocol)", rus: "протокол динамической настройки хоста" },
    { eng: "Internet", rus: "интернет" }, { eng: "IP address (Internet Protocol address)", rus: "IP-адрес" },
    { eng: "LAN (local area network)", rus: "локальная сеть" }, { eng: "network", rus: "сеть" },
    { eng: "router", rus: "маршрутизатор" }, { eng: "WLAN (wireless local area network)", rus: "беспроводная локальная сеть" },
    { eng: "desktop", rus: "рабочий стол" }, { eng: "drag", rus: "перетаскивать" },
    { eng: "folder", rus: "папка" }, { eng: "GUI (graphical user interface)", rus: "графический интерфейс пользователя" },
    { eng: "icon", rus: "иконка" }, { eng: "maximize", rus: "развернуть" },
    { eng: "menu", rus: "меню" }, { eng: "minimize", rus: "свернуть" },
    { eng: "OS (operating system)", rus: "операционная система" }, { eng: "pointer", rus: "указатель" },
    { eng: "shortcut", rus: "ярлык" }, { eng: "window", rus: "окно" },
    { eng: "compatibility", rus: "совместимость" }, { eng: "document", rus: "документ" },
    { eng: "font", rus: "шрифт" }, { eng: "format", rus: "формат" },
    { eng: "formatting", rus: "форматирование" }, { eng: "layout", rus: "макет" },
    { eng: "macro", rus: "макрос" }, { eng: "spell check", rus: "проверка орфографии" },
    { eng: "template", rus: "шаблон" }, { eng: "word processing program", rus: "текстовый процессор" },
    { eng: "attachment", rus: "вложение" }, { eng: "domain name", rus: "доменное имя" },
    { eng: "email address", rus: "адрес электронной почты" }, { eng: "email client", rus: "почтовый клиент" },
    { eng: "ISP (Internet Service Provider)", rus: "интернет-провайдер" }, { eng: "password", rus: "пароль" },
    { eng: "POP3 (Post Office Protocol)", rus: "POP3" }, { eng: "SMTP (Simple Mail Transfer Protocol)", rus: "SMTP-сервер" },
    { eng: "username", rus: "имя пользователя" }, { eng: "webmail", rus: "веб-почта" },
    { eng: "HTML (Hypertext Markup Language)", rus: "HTML" }, { eng: "http", rus: "http" },
    { eng: "hyperlink", rus: "гиперссылка" }, { eng: "meta tag", rus: "мета-тег" },
    { eng: "search engine", rus: "поисковая система" }, { eng: "URL (Uniform Resource Locator)", rus: "унифицированный указатель ресурса" },
    { eng: "web browser", rus: "веб-браузер" }, { eng: "web host", rus: "веб-хостинг" },
    { eng: "web site", rus: "веб-сайт" }, { eng: "www (World Wide Web)", rus: "www" },
    { eng: "contrast", rus: "контраст" }, { eng: "crop", rus: "обрезка" },
    { eng: "exposure", rus: "экспозиция" }, { eng: "graphic editing program", rus: "графический редактор" },
    { eng: "graphics", rus: "графика" }, { eng: "JPEG (Joint Photographic Experts Group)", rus: "JPEG" },
    { eng: "pixel", rus: "пиксель" }, { eng: "resize", rus: "изменение размера" },
    { eng: "resolution", rus: "разрешение" }, { eng: "tint", rus: "оттенок" },
    { eng: "cell", rus: "ячейка" }, { eng: "database field (field)", rus: "поле базы данных" },
    { eng: "database", rus: "база данных" }, { eng: "formula", rus: "формула" },
    { eng: "function", rus: "функция" }, { eng: "operator", rus: "оператор" },
    { eng: "query", rus: "запрос" }, { eng: "sort", rus: "сортировка" },
    { eng: "spreadsheet", rus: "электронная таблица" }, { eng: "table", rus: "таблица" },
    { eng: "worksheet", rus: "рабочий лист" }, { eng: "appearance", rus: "внешний вид" },
    { eng: "coding", rus: "программирование" }, { eng: "content", rus: "контент" },
    { eng: "CSS (cascading style sheets)", rus: "каскадные таблицы стилей" }, { eng: "functionality", rus: "функциональность" },
    { eng: "navigation", rus: "навигация" }, { eng: "usability", rus: "юзабилити" },
    { eng: "visibility", rus: "видимость" }, { eng: "web design", rus: "веб-дизайн" },
    { eng: "web development", rus: "веб-разработка" }, { eng: "clip art", rus: "клипарт" },
    { eng: "comprehensive layout", rus: "полный макет" }, { eng: "design", rus: "дизайн" },
    { eng: "desktop publishing software", rus: "программа для настольного издательства" }, { eng: "desktop publishing", rus: "настольное издательство" },
    { eng: "electronic page", rus: "электронные страницы" }, { eng: "electronic paper", rus: "электронная бумага" },
    { eng: "electrostatic printing", rus: "электростатическая печать" }, { eng: "graphic communications", rus: "графические коммуникации" },
    { eng: "offset lithography", rus: "офсетная литография" }, { eng: "page layout", rus: "макет страницы" },
    { eng: "bandwidth", rus: "пропускная способность" }, { eng: "dedicated system", rus: "выделенная система" },
    { eng: "document sharing", rus: "совместное использование документов" }, { eng: "echo-cancellation", rus: "эхоподавление" },
    { eng: "multipoint videoconference", rus: "многоточечная видеоконференция" }, { eng: "video bridge", rus: "видеомост" },
    { eng: "videoconferencing", rus: "видеоконференция" }, { eng: "webcam", rus: "веб-камера" },
    { eng: "affiliate", rus: "партнер" }, { eng: "banner", rus: "баннер" },
    { eng: "brick and mortar", rus: "традиционный магазин" }, { eng: "certificate authority", rus: "центр сертификации" },
    { eng: "digital certificate", rus: "цифровой сертификат" }, { eng: "e-commerce", rus: "электронная коммерция" },
    { eng: "FAQs (Frequently Asked Questions)", rus: "часто задаваемые вопросы" }, { eng: "shopping cart", rus: "корзина покупок" },
    { eng: "traffic", rus: "трафик" }
];

// --- ФАКТЫ ---
const facts = [
    "Термин «баг» (bug) появился в 1947 году, когда на реле компьютера Mark II нашли настоящего мотылька. С тех пор любую ошибку в программе называют именно так.",
    "Самый первый компьютерный вирус был создан в 1971 году и назывался Creeper. Он не наносил вреда, а просто выводил на экран сообщение: «I'm the creeper, catch me if you can!»",
    "Слово «Software» впервые появилось в 1958 году в статье математика Джона Тьюки.",
    "Первый жесткий диск, выпущенный IBM в 1956 году, весил более тонны и хранил всего 5 мегабайт данных.",
    "Язык программирования Python получил свое название не в честь змеи, а в честь комедийного шоу «Monty Python's Flying Circus».",
    "Символ «@» в адресах электронной почты появился благодаря Рэю Томлинсону в 1971 году. Он выбрал его, потому что эта клавиша была редко используемой.",
    "Первая компьютерная мышь была сделана из дерева. Ее изобрел Дуглас Энгельбарт в 1964 году.",
    "Слово «алгоритм» происходит от имени персидского математика Аль-Хорезми, жившего в IX веке.",
    "Около 90% всего объема данных в мире было создано за последние два года.",
    "Первый веб-сайт в истории до сих пор работает по адресу info.cern.ch."
];