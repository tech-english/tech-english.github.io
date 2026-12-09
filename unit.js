let currentUnit = 1;

function openUnit(unitNumber) {
    currentUnit = unitNumber;
    showPage('unit', null);
    
    document.getElementById('unit-title').textContent = `Unit ${unitNumber}: ${unitTitles[unitNumber - 1]}`;
    
    const unit = unitData[unitNumber];
    if (unit && unit.words) {
        renderVocab(unit.words);
    } else {
        document.getElementById('vocab-list').innerHTML = '<p style="color: var(--text-muted);">Слова для этого юнита скоро появятся.</p>';
    }

    const btnWords = document.getElementById('tab-btn-words');
    const btnReading = document.getElementById('tab-btn-reading');
    const btnListening = document.getElementById('tab-btn-listening');
    
    btnWords.classList.add('active');
    btnWords.classList.remove('locked-tab');
    
    btnReading.classList.remove('active');
    btnListening.classList.remove('active');

    const unlocked = pGet(`unit_${currentUnit}_reading_unlocked`) === 'true';
    if (unlocked) {
        btnReading.classList.remove('locked-tab');
        btnListening.classList.remove('locked-tab');
    } else {
        btnReading.classList.add('locked-tab');
        btnListening.classList.add('locked-tab');
    }

    if (unit && unit.reading) {
        renderReading(unit.reading);
    } else {
        document.getElementById('tab-reading').innerHTML = '<p style="text-align: center; padding: 40px;">Текст для чтения скоро появится.</p>';
    }

    if (unit && unit.listening) {
        renderListening(unit.listening);
    } else {
        document.getElementById('tab-listening').innerHTML = '<p style="text-align: center; padding: 40px;">Аудирование скоро появится.</p>';
    }

    switchTab('words', null);
}

/* ============================================================
   ОВЕРЛЕЙ БЛОКИРОВКИ (блюр + плашка)
   ============================================================ */
function applyLockOverlay(tabId, unlocked) {
    const tab = document.getElementById(tabId);
    if (!tab) return;

    const old = tab.querySelector('.lock-overlay');
    if (old) old.remove();
    tab.classList.remove('locked-content');

    if (unlocked) return;

    tab.classList.add('locked-content');

    const overlay = document.createElement('div');
    overlay.className = 'lock-overlay';
    overlay.innerHTML = `
        <div class="lock-overlay-inner">
            <div class="lock-icon">🔒</div>
            <div class="lock-text">
                <strong>Раздел закрыт</strong>
                <span>Сначала пройдите тест по словам, чтобы открыть этот раздел.</span>
            </div>
            <button class="btn-secondary lock-btn" onclick="switchTab('words', event)">Перейти к тесту</button>
        </div>
    `;
    tab.insertBefore(overlay, tab.firstChild);
}

function renderVocab(wordsArray) {
    const container = document.getElementById('vocab-list');
    container.innerHTML = '';
    container.classList.remove('test-mode'); 
    
    const unlocked = pGet(`unit_${currentUnit}_reading_unlocked`) === 'true';
    const btnReading = document.getElementById('tab-btn-reading');
    const btnListening = document.getElementById('tab-btn-listening');
    if (unlocked) {
        if (btnReading) btnReading.classList.remove('locked-tab');
        if (btnListening) btnListening.classList.remove('locked-tab');
    } else {
        if (btnReading) btnReading.classList.add('locked-tab');
        if (btnListening) btnListening.classList.add('locked-tab');
    }
    
    const savedResult = pGet(`unit_${currentUnit}_vocab_result`);
    
    if (savedResult) {
        const result = JSON.parse(savedResult);
        container.innerHTML = `
            <div class="test-result">
                <h3>Тест уже пройден!</h3>
                <p>Вы правильно ответили на <strong>${result.score}</strong> из <strong>${result.total}</strong>.</p>
                <p style="font-size: 16px; margin-top: -20px;">${result.message}</p>
                <div class="test-buttons">
                    <button onclick="startVocabTest()" class="btn-primary">Пройти заново</button>
                    <button onclick="resetVocabTest()" class="btn-secondary">Вернуться к словарю</button>
                </div>
            </div>
        `;
        return;
    }

    wordsArray.forEach(word => {
        const div = document.createElement('div');
        div.className = 'vocab-item';
        
        div.onclick = function() {
            this.classList.toggle('active');
        };

        div.innerHTML = `
            <div class="vocab-header">
                <div class="vocab-title-block">
                    <h4>${word.eng}</h4>
                    <span class="vocab-word-trans">${word.rus}</span>
                </div>
                <span class="toggle-icon">+</span>
            </div>
            <div class="vocab-content">
                <div class="vocab-inner-padding">
                    <p class="vocab-def">${word.def}</p>
                    <p class="vocab-def-trans">${word.defRus}</p>
                </div>
            </div>
        `;
        container.appendChild(div);
    });
}

function resetVocabTest() {
    pRemove(`unit_${currentUnit}_vocab_result`);
    const unit = unitData[currentUnit];
    if (unit && unit.words) {
        renderVocab(unit.words);
    }
}

function switchTab(tabName, event) {
    document.querySelectorAll('.tab-content').forEach(el => el.style.display = 'none');
    document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));

    document.getElementById(`tab-${tabName}`).style.display = 'block';
    
    const activeBtn = document.getElementById(`tab-btn-${tabName}`);
    if (activeBtn) activeBtn.classList.add('active');

    if (tabName === 'reading' || tabName === 'listening') {
        const unlocked = pGet(`unit_${currentUnit}_reading_unlocked`) === 'true';
        applyLockOverlay(`tab-${tabName}`, unlocked);
    }
}

// --- ТЕСТ ПО СЛОВАМ ---
function startVocabTest() {
    const container = document.getElementById('vocab-list');
    const btnStart = document.getElementById('btn-start-test');
    const unit = unitData[currentUnit];
    const wordsForTest = unit ? unit.words : null;
    
    if (!wordsForTest || wordsForTest.length === 0) return;

    pRemove(`unit_${currentUnit}_vocab_result`);

    if (btnStart) btnStart.style.display = 'none';

    container.classList.add('test-mode');

    let currentQuestionIndex = 0;
    let score = 0;
    let totalQuestions = wordsForTest.length;

    const shuffledWords = [...wordsForTest].sort(() => 0.5 - Math.random());
    const questionTypes = shuffledWords.map((_, index) => index % 3);

    function showQuestion() {
        if (currentQuestionIndex >= totalQuestions) {
            showResult();
            return;
        }

        const currentWord = shuffledWords[currentQuestionIndex];
        const type = questionTypes[currentQuestionIndex];
        
        let questionText = "";
        let correctAnswer = "";
        let options = [];
        let typeLabel = "";

        if (type === 0) {
            typeLabel = "Выберите правильный перевод";
            questionText = currentWord.eng;
            correctAnswer = currentWord.rus;
            let wrongOptions = wordsForTest.filter(w => w.eng !== currentWord.eng).sort(() => 0.5 - Math.random()).slice(0, 3).map(w => w.rus);
            options = [correctAnswer, ...wrongOptions].sort(() => 0.5 - Math.random());
        } else if (type === 1) {
            typeLabel = "Выберите правильное английское слово";
            questionText = currentWord.rus;
            correctAnswer = currentWord.eng;
            let wrongOptions = wordsForTest.filter(w => w.eng !== currentWord.eng).sort(() => 0.5 - Math.random()).slice(0, 3).map(w => w.eng);
            options = [correctAnswer, ...wrongOptions].sort(() => 0.5 - Math.random());
        } else {
            typeLabel = "Какое слово подходит под это определение?";
            questionText = currentWord.def;
            correctAnswer = currentWord.eng;
            let wrongOptions = wordsForTest.filter(w => w.eng !== currentWord.eng).sort(() => 0.5 - Math.random()).slice(0, 3).map(w => w.eng);
            options = [correctAnswer, ...wrongOptions].sort(() => 0.5 - Math.random());
        }

        container.innerHTML = `
            <div class="test-container">
                <div class="test-header">
                    <div class="test-type">${typeLabel}</div>
                    <div class="test-question">${questionText}</div>
                </div>
                <div class="test-options">
                    ${options.map(opt => `<button class="test-option" onclick="checkAnswer(this, '${opt.replace(/'/g, "\\'")}', '${correctAnswer.replace(/'/g, "\\'")}')">${opt}</button>`).join('')}
                </div>
            </div>
        `;
    }

    window.checkAnswer = function(btn, selected, correct) {
        const allOptions = document.querySelectorAll('.test-option');
        allOptions.forEach(b => b.classList.add('disabled'));

        if (selected === correct) {
            btn.classList.add('correct');
            score++;
        } else {
            btn.classList.add('wrong');
            allOptions.forEach(b => {
                if (b.innerText === correct) b.classList.add('correct');
            });
        }

        const nextBtn = document.createElement('button');
        nextBtn.className = 'btn-primary';
        nextBtn.innerText = 'Далее';
        nextBtn.style.marginTop = '20px';
        nextBtn.onclick = () => {
            currentQuestionIndex++;
            showQuestion();
        };
        document.querySelector('.test-container').appendChild(nextBtn);
    };

    function showResult() {
        let message = "";
        let percent = (score / totalQuestions) * 100;
        
        if (percent === 100) message = "Идеальный результат!";
        else if (percent >= 80) message = "Отличный результат!";
        else if (percent >= 70) message = "Хорошо! Чтение и аудирование открыты.";
        else message = "Нужно набрать больше, чтобы открыть чтение и аудирование.";

        if (percent >= 70) {
            const btnReading = document.getElementById('tab-btn-reading');
            const btnListening = document.getElementById('tab-btn-listening');
            btnReading.classList.remove('locked-tab');
            btnListening.classList.remove('locked-tab');
            pSet(`unit_${currentUnit}_reading_unlocked`, 'true');
            applyLockOverlay('tab-reading', true);
            applyLockOverlay('tab-listening', true);
        } else {
            pRemove(`unit_${currentUnit}_reading_unlocked`);
            const btnReading = document.getElementById('tab-btn-reading');
            const btnListening = document.getElementById('tab-btn-listening');
            btnReading.classList.add('locked-tab');
            btnListening.classList.add('locked-tab');
            applyLockOverlay('tab-reading', false);
            applyLockOverlay('tab-listening', false);
        }

        pSet(`unit_${currentUnit}_vocab_result`, JSON.stringify({
            score: score,
            total: totalQuestions,
            message: message
        }));

        container.innerHTML = `
            <div class="test-result">
                <h3>Тест завершен!</h3>
                <p>Вы правильно ответили на <strong>${score}</strong> из <strong>${totalQuestions}</strong>.</p>
                <p style="font-size: 16px; margin-top: -20px;">${message}</p>
                <div class="test-buttons">
                    <button onclick="startVocabTest()" class="btn-primary">Пройти заново</button>
                    <button onclick="exitTest()" class="btn-secondary">Вернуться к словарю</button>
                </div>
            </div>
        `;
        
        checkUnitCompletion();
    }

    showQuestion();
}

function exitTest() {
    const container = document.getElementById('vocab-list');
    container.classList.remove('test-mode');
    
    const unit = unitData[currentUnit];
    if (unit && unit.words) {
        renderVocab(unit.words);
    }
}

// --- ЧТЕНИЕ ---
function renderReading(readingData) {
    if (!readingData) {
        document.getElementById('tab-reading').innerHTML = '<p style="text-align: center; padding: 40px;">Текст для чтения скоро появится.</p>';
        return;
    }

    document.getElementById('reading-title').textContent = readingData.title;
    
    const textContainer = document.getElementById('reading-text');
    if (readingData.htmlText) {
        textContainer.innerHTML = readingData.htmlText;
    } else {
        textContainer.textContent = readingData.text;
    }

    const orderContainer = document.getElementById('order-container');
    orderContainer.innerHTML = '';
    
    if (readingData.orderTask) {
        const savedOrder = pGet(`unit_${currentUnit}_reading_order`);
        const savedOrderResult = pGet(`unit_${currentUnit}_reading_order_result`);
        
        let itemsToRender = [];

        if (savedOrder) {
            itemsToRender = JSON.parse(savedOrder);
        } else {
            itemsToRender = [...readingData.orderTask.items].sort(() => 0.5 - Math.random());
        }

        itemsToRender.forEach((item, index) => {
            const div = document.createElement('div');
            div.className = 'order-item';
            
            const numberSpan = document.createElement('span');
            numberSpan.className = 'order-number';
            numberSpan.innerText = (index + 1);
            
            const textSpan = document.createElement('span');
            textSpan.innerText = item;
            textSpan.style.flex = '1';
            
            div.appendChild(numberSpan);
            div.appendChild(textSpan);
            div.dataset.text = item;
            
            const btnUp = document.createElement('button');
            btnUp.className = 'order-btn';
            btnUp.innerText = '↑';
            btnUp.title = 'Вверх';
            btnUp.onclick = () => moveOrderItem(div, -1);
            
            const btnDown = document.createElement('button');
            btnDown.className = 'order-btn';
            btnDown.innerText = '↓';
            btnDown.title = 'Вниз';
            btnDown.onclick = () => moveOrderItem(div, 1);
            
            div.appendChild(btnUp);
            div.appendChild(btnDown);
            
            orderContainer.appendChild(div);
        });

        const resultDiv = document.getElementById('order-result');
        if (savedOrderResult === 'true') {
            resultDiv.textContent = "Правильный порядок!";
            resultDiv.className = "order-result success";
        } else {
            resultDiv.textContent = "";
            resultDiv.className = "order-result";
        }
    }

    const tfContainer = document.getElementById('tf-container');
    tfContainer.innerHTML = '';
    const savedTF = JSON.parse(pGet(`unit_${currentUnit}_reading_tf`)) || {};

    readingData.trueFalse.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'tf-item';
        
        const userAnswer = savedTF[index];
        let btnTrueClass = 'tf-option-btn';
        let btnFalseClass = 'tf-option-btn';
        let feedbackText = '';
        let feedbackClass = 'tf-feedback';
        let disabled = '';

        if (userAnswer !== undefined) {
            disabled = 'disabled';
            if (userAnswer === item.answer) {
                if (item.answer === true) btnTrueClass += ' correct';
                else btnFalseClass += ' correct';
                feedbackText = "Верно!";
                feedbackClass += ' correct';
            } else {
                if (userAnswer === true) btnTrueClass += ' wrong';
                else btnFalseClass += ' wrong';
                if (item.answer === true) btnTrueClass += ' correct';
                else btnFalseClass += ' correct';
                feedbackText = "Неверно. Правильный ответ подсвечен зеленым.";
                feedbackClass += ' wrong';
            }
        }

        div.innerHTML = `
            <div class="tf-statement">${index + 1}. ${item.statement}</div>
            <div class="tf-options">
                <button class="${btnTrueClass} ${disabled}" onclick="selectTF(this, ${index}, true)">True</button>
                <button class="${btnFalseClass} ${disabled}" onclick="selectTF(this, ${index}, false)">False</button>
            </div>
            <div class="${feedbackClass}" id="tf-feedback-${index}">${feedbackText}</div>
        `;
        tfContainer.appendChild(div);
    });

    window.currentTFAnswers = readingData.trueFalse;
}

let draggedItem = null;

function handleDragStart(e) {
    draggedItem = this;
    this.classList.add('dragging');
}

function handleDragOver(e) {
    e.preventDefault();
}

function handleDrop(e) {
    e.preventDefault();
    if (this !== draggedItem) {
        const allItems = [...document.querySelectorAll('.order-item')];
        const draggedIndex = allItems.indexOf(draggedItem);
        const droppedIndex = allItems.indexOf(this);
        
        if (draggedIndex < droppedIndex) {
            this.parentNode.insertBefore(draggedItem, this.nextSibling);
        } else {
            this.parentNode.insertBefore(draggedItem, this);
        }
        updateOrderNumbers();
    }
}

function handleDragEnd() {
    this.classList.remove('dragging');
    draggedItem = null;
    checkOrder();
}

function updateOrderNumbers() {
    const allItems = document.querySelectorAll('.order-item');
    allItems.forEach((item, index) => {
        item.querySelector('.order-number').innerText = (index + 1);
    });
}

function moveOrderItem(item, direction) {
    const parent = item.parentNode;
    const items = [...parent.querySelectorAll('.order-item')];
    const idx = items.indexOf(item);
    const newIdx = idx + direction;
    if (newIdx < 0 || newIdx >= items.length) return;
    
    if (direction === -1) {
        parent.insertBefore(item, items[newIdx]);
    } else {
        parent.insertBefore(item, items[newIdx].nextSibling);
    }
    updateOrderNumbers();
    checkOrder();
}

function checkOrder() {
    const currentOrder = [...document.querySelectorAll('.order-item')].map(el => el.dataset.text);
    const correctOrder = unitData[currentUnit].reading.orderTask.correctOrder;
    
    pSet(`unit_${currentUnit}_reading_order`, JSON.stringify(currentOrder));

    const resultDiv = document.getElementById('order-result');
    
    if (JSON.stringify(currentOrder) === JSON.stringify(correctOrder)) {
        resultDiv.textContent = "Правильный порядок!";
        resultDiv.className = "order-result success";
        pSet(`unit_${currentUnit}_reading_order_result`, 'true');
    } else {
        resultDiv.textContent = "Пока неверно. Попробуйте переставить шаги.";
        resultDiv.className = "order-result error";
        pRemove(`unit_${currentUnit}_reading_order_result`);
    }
    
    checkUnitCompletion();
}

window.selectTF = function(btn, index, value) {
    const parent = btn.parentElement;
    const feedback = document.getElementById(`tf-feedback-${index}`);
    const correctAnswer = window.currentTFAnswers[index].answer;
    
    const savedTF = JSON.parse(pGet(`unit_${currentUnit}_reading_tf`)) || {};
    savedTF[index] = value;
    pSet(`unit_${currentUnit}_reading_tf`, JSON.stringify(savedTF));

    parent.querySelectorAll('.tf-option-btn').forEach(b => {
        b.classList.remove('correct', 'wrong');
        b.classList.add('disabled');
    });

    if (value === correctAnswer) {
        btn.classList.add('correct');
        feedback.textContent = "Верно!";
        feedback.className = "tf-feedback correct";
    } else {
        btn.classList.add('wrong');
        parent.querySelectorAll('.tf-option-btn').forEach(b => {
            if (b.innerText === 'True' && correctAnswer === true) b.classList.add('correct');
            if (b.innerText === 'False' && correctAnswer === false) b.classList.add('correct');
        });
        feedback.textContent = "Неверно. Правильный ответ подсвечен зеленым.";
        feedback.className = "tf-feedback wrong";
    }
    
    checkUnitCompletion();
};

// --- АУДИРОВАНИЕ ---
function renderListening(listeningData) {
    if (!listeningData) {
        document.getElementById('tab-listening').innerHTML = '<p style="text-align: center; padding: 40px;">Аудирование скоро появится.</p>';
        return;
    }

    document.getElementById('listening-title').textContent = listeningData.title;

    const container = document.getElementById('transcript-container');
    container.innerHTML = '';

    const isListeningChecked = pGet(`unit_${currentUnit}_listening_checked`) === 'true';
    const savedAnswers = JSON.parse(pGet(`unit_${currentUnit}_listening_questions`)) || {};
    const savedResultText = pGet(`unit_${currentUnit}_listening_result_text`);

    if (listeningData.questions) {
        listeningData.questions.forEach((q, qIndex) => {
            const qDiv = document.createElement('div');
            qDiv.className = 'listening-question';

            const qText = document.createElement('p');
            qText.innerHTML = `<strong>${qIndex + 1}. ${q.q}</strong>`;
            qDiv.appendChild(qText);

            if (q.type === 'choice') {
                const optionsDiv = document.createElement('div');
                optionsDiv.className = 'listening-options';
                q.options.forEach((opt, optIndex) => {
                    const label = document.createElement('label');
                    const isChecked = savedAnswers[qIndex] === optIndex ? 'checked' : '';
                    const isDisabled = isListeningChecked ? 'disabled' : '';
                    label.innerHTML = `
                        <input type="radio" name="q_${qIndex}" value="${optIndex}" ${isChecked} ${isDisabled}>
                        <span>${opt}</span>
                    `;
                    optionsDiv.appendChild(label);
                });
                qDiv.appendChild(optionsDiv);
            } else if (q.type === 'input') {
                const inputDiv = document.createElement('div');
                const savedValue = savedAnswers[qIndex] || '';
                const isDisabled = isListeningChecked ? 'disabled' : '';
                inputDiv.innerHTML = `
                    <input type="text" id="input_q_${qIndex}" value="${savedValue}" ${isDisabled} placeholder="Введите ответ...">
                `;
                qDiv.appendChild(inputDiv);
            }

            container.appendChild(qDiv);
        });
    }

    if (!isListeningChecked) {
        document.querySelectorAll('.listening-question input').forEach(input => {
            if (input.type === 'radio') {
                input.addEventListener('change', () => {
                    const qIndex = parseInt(input.name.replace('q_', ''));
                    const saved = JSON.parse(pGet(`unit_${currentUnit}_listening_questions`)) || {};
                    saved[qIndex] = parseInt(input.value);
                    pSet(`unit_${currentUnit}_listening_questions`, JSON.stringify(saved));
                });
            } else {
                input.addEventListener('input', () => {
                    const qIndex = parseInt(input.id.replace('input_q_', ''));
                    const saved = JSON.parse(pGet(`unit_${currentUnit}_listening_questions`)) || {};
                    saved[qIndex] = input.value;
                    pSet(`unit_${currentUnit}_listening_questions`, JSON.stringify(saved));
                });
            }
        });
    }

    const audioElement = document.getElementById('audio-element');
    const playPauseBtn = document.getElementById('play-pause-btn');
    const seekSlider = document.getElementById('seek-slider');
    const timeDisplay = document.getElementById('audio-time');
    const btnCheck = document.getElementById('btn-check-listening');
    const resultDiv = document.getElementById('listening-result');

    if (isListeningChecked) {
        if (btnCheck) btnCheck.style.display = 'none';
        if (resultDiv) {
            resultDiv.textContent = "Все ответы верны!";
            resultDiv.className = "order-result success";
        }
        document.querySelectorAll('.listening-question input').forEach(inp => inp.disabled = true);
    } else {
        if (btnCheck) btnCheck.style.display = 'block';
        if (resultDiv) {
            if (savedResultText) {
                resultDiv.textContent = savedResultText;
                resultDiv.className = "order-result error";
            } else {
                resultDiv.textContent = '';
                resultDiv.className = "order-result";
            }
        }
    }

    if (listeningData.audioSrc && audioElement) {
        audioElement.src = listeningData.audioSrc;
        if (playPauseBtn) {
            playPauseBtn.onclick = () => {
                if (audioElement.paused) { audioElement.play(); playPauseBtn.innerText = '❚❚'; }
                else { audioElement.pause(); playPauseBtn.innerText = '▶'; }
            };
        }
        audioElement.addEventListener('timeupdate', () => {
            const current = audioElement.currentTime;
            const duration = audioElement.duration || 0;
            if (duration > 0 && seekSlider) seekSlider.value = (current / duration) * 100;
            if (timeDisplay) timeDisplay.textContent = `${formatTime(current)} / ${formatTime(duration)}`;
        });
        if (seekSlider) {
            seekSlider.addEventListener('input', () => {
                if (audioElement.duration) audioElement.currentTime = (seekSlider.value / 100) * audioElement.duration;
            });
        }
        audioElement.addEventListener('ended', () => { if (playPauseBtn) playPauseBtn.innerText = '▶'; });
    } else if (playPauseBtn && timeDisplay) {
        playPauseBtn.disabled = true;
        timeDisplay.textContent = "Аудио не загружено";
    }
}

function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

function toggleAudio() {
    const audioElement = document.getElementById('audio-element');
    const playPauseBtn = document.getElementById('play-pause-btn');
    if (!audioElement || !playPauseBtn) return;
    if (audioElement.paused) { audioElement.play(); playPauseBtn.innerText = '❚❚'; }
    else { audioElement.pause(); playPauseBtn.innerText = '▶'; }
}

function checkListeningAnswers() {
    const listeningData = unitData[currentUnit].listening;
    if (!listeningData || !listeningData.questions) return;

    let correctCount = 0;
    let total = listeningData.questions.length;

    listeningData.questions.forEach((q, qIndex) => {
        if (q.type === 'choice') {
            const selected = document.querySelector(`input[name="q_${qIndex}"]:checked`);
            if (selected && parseInt(selected.value) === q.correct) {
                correctCount++;
            }
        } else if (q.type === 'input') {
            const inputEl = document.getElementById(`input_q_${qIndex}`);
            if (inputEl) {
                const userAnswer = inputEl.value.trim().toLowerCase();
                const correctAnswer = q.correct.toLowerCase();
                if (userAnswer === correctAnswer) {
                    correctCount++;
                }
            }
        }
    });

    const resultDiv = document.getElementById('listening-result');
    if (correctCount === total) {
        if (resultDiv) {
            resultDiv.textContent = "Все ответы верны!";
            resultDiv.className = "order-result success";
        }
        pSet(`unit_${currentUnit}_listening_checked`, 'true');
        pRemove(`unit_${currentUnit}_listening_result_text`);
        const btnCheck = document.getElementById('btn-check-listening');
        if (btnCheck) btnCheck.style.display = 'none';
        document.querySelectorAll('.listening-question input').forEach(inp => inp.disabled = true);
    } else {
        if (resultDiv) {
            resultDiv.textContent = `Правильно ${correctCount} из ${total}. Попробуйте еще раз.`;
            resultDiv.className = "order-result error";
        }
        pRemove(`unit_${currentUnit}_listening_checked`);
        pSet(`unit_${currentUnit}_listening_result_text`, `Правильно ${correctCount} из ${total}. Попробуйте еще раз.`);
    }

    checkUnitCompletion();
}

function checkUnitCompletion() {
    const isVocabDone = pGet(`unit_${currentUnit}_reading_unlocked`) === 'true';
    
    const savedOrderResult = pGet(`unit_${currentUnit}_reading_order_result`);
    const savedTF = pGet(`unit_${currentUnit}_reading_tf`);
    
    let isReadingDone = false;
    
    if (savedOrderResult === 'true' && savedTF) {
        const tf = JSON.parse(savedTF);
        const correctTF = unitData[currentUnit].reading.trueFalse;
        const isTFCorrect = correctTF.every((item, index) => tf[index] === item.answer);
        isReadingDone = isTFCorrect;
    }
    
    const isListeningDone = pGet(`unit_${currentUnit}_listening_checked`) === 'true';
    
    if (isVocabDone && isReadingDone && isListeningDone) {
        pSet(`unit_${currentUnit}_completed`, 'true');
        checkFinalTestUnlock();
    }
}

// --- ТОСТ ---
function showToast(message) {
    let toast = document.getElementById('custom-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'custom-toast';
        toast.className = 'custom-toast';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}