// AITE - AI Translation Education Demo
// Main JavaScript file

document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initTranslator();
    initContactForm();
    initScrollEffects();
});

// =====================
// Navigation
// =====================
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');

            // Update active state
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Active state on scroll
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

// =====================
// Translator
// =====================
function initTranslator() {
    const sourceText = document.getElementById('source-text');
    const targetText = document.getElementById('target-text');
    const sourceLang = document.getElementById('source-lang');
    const targetLang = document.getElementById('target-lang');
    const translateBtn = document.getElementById('translate-btn');
    const swapBtn = document.getElementById('swap-btn');
    const clearBtn = document.getElementById('clear-btn');
    const copyBtn = document.getElementById('copy-btn');
    const speakBtn = document.getElementById('speak-btn');
    const charCount = document.getElementById('char-count');

    // Character count
    sourceText.addEventListener('input', function() {
        const count = this.value.length;
        charCount.textContent = `${count} / 5000`;
    });

    // Clear button
    clearBtn.addEventListener('click', function() {
        sourceText.value = '';
        targetText.textContent = '번역 결과가 여기에 표시됩니다...';
        targetText.style.color = '#7f8c8d';
        charCount.textContent = '0 / 5000';
    });

    // Swap languages
    swapBtn.addEventListener('click', function() {
        const tempLang = sourceLang.value;
        sourceLang.value = targetLang.value;
        targetLang.value = tempLang;

        // Also swap text if there's translated content
        if (targetText.textContent && targetText.textContent !== '번역 결과가 여기에 표시됩니다...') {
            const tempText = sourceText.value;
            sourceText.value = targetText.textContent;
            targetText.textContent = tempText;
            targetText.style.color = '#2c3e50';
            charCount.textContent = `${sourceText.value.length} / 5000`;
        }
    });

    // Translate button
    translateBtn.addEventListener('click', function() {
        const text = sourceText.value.trim();
        if (!text) {
            alert('번역할 텍스트를 입력해주세요.');
            return;
        }

        // Show loading
        translateBtn.textContent = '번역 중...';
        translateBtn.disabled = true;

        // Simulate AI translation (mock)
        setTimeout(function() {
            const translatedText = mockTranslate(text, sourceLang.value, targetLang.value);
            targetText.textContent = translatedText;
            targetText.style.color = '#2c3e50';
            translateBtn.textContent = '번역하기';
            translateBtn.disabled = false;
        }, 800);
    });

    // Copy button
    copyBtn.addEventListener('click', function() {
        const text = targetText.textContent;
        if (text && text !== '번역 결과가 여기에 표시됩니다...') {
            navigator.clipboard.writeText(text).then(function() {
                const originalText = copyBtn.textContent;
                copyBtn.textContent = '복사됨!';
                setTimeout(() => copyBtn.textContent = originalText, 1500);
            });
        }
    });

    // Speak button (Text-to-Speech)
    speakBtn.addEventListener('click', function() {
        const text = targetText.textContent;
        if (text && text !== '번역 결과가 여기에 표시됩니다...' && 'speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = getLangCode(targetLang.value);
            window.speechSynthesis.speak(utterance);
        }
    });
}

// Mock translation function (simulated AI translation)
function mockTranslate(text, sourceLang, targetLang) {
    // Sample translations for demo purposes
    const translations = {
        'ko-en': {
            '안녕하세요': 'Hello',
            '감사합니다': 'Thank you',
            '좋은 하루 되세요': 'Have a nice day',
            '인공지능': 'Artificial Intelligence',
            '번역': 'Translation'
        },
        'ko-ja': {
            '안녕하세요': 'こんにちは',
            '감사합니다': 'ありがとうございます',
            '좋은 하루 되세요': '良い一日を',
            '인공지능': '人工知能',
            '번역': '翻訳'
        },
        'ko-zh': {
            '안녕하세요': '你好',
            '감사합니다': '谢谢',
            '좋은 하루 되세요': '祝你有美好的一天',
            '인공지능': '人工智能',
            '번역': '翻译'
        },
        'en-ko': {
            'hello': '안녕하세요',
            'thank you': '감사합니다',
            'have a nice day': '좋은 하루 되세요',
            'artificial intelligence': '인공지능',
            'translation': '번역'
        },
        'en-ja': {
            'hello': 'こんにちは',
            'thank you': 'ありがとうございます',
            'artificial intelligence': '人工知能'
        },
        'en-zh': {
            'hello': '你好',
            'thank you': '谢谢',
            'artificial intelligence': '人工智能'
        },
        'ja-ko': {
            'こんにちは': '안녕하세요',
            'ありがとうございます': '감사합니다',
            '人工知能': '인공지능'
        },
        'zh-ko': {
            '你好': '안녕하세요',
            '谢谢': '감사합니다',
            '人工智能': '인공지능'
        }
    };

    const langKey = `${sourceLang}-${targetLang}`;
    const dict = translations[langKey] || {};

    // Try to find exact match (case insensitive for English)
    const lowerText = text.toLowerCase();
    if (dict[text] || dict[lowerText]) {
        return dict[text] || dict[lowerText];
    }

    // If no match, simulate a "translation" by adding a note
    const langNames = {
        'ko': '한국어',
        'en': '영어',
        'ja': '일본어',
        'zh': '중국어'
    };

    return `[${langNames[targetLang]}로 번역됨] ${text}\n\n(실제 AI 번역 서비스에서는 정확한 번역이 제공됩니다)`;
}

function getLangCode(lang) {
    const codes = {
        'ko': 'ko-KR',
        'en': 'en-US',
        'ja': 'ja-JP',
        'zh': 'zh-CN'
    };
    return codes[lang] || 'en-US';
}

// =====================
// Learning / Quiz
// =====================
const quizData = {
    beginner: [
        {
            question: '"안녕하세요"를 영어로 올바르게 번역한 것은?',
            options: ['Goodbye', 'Hello', 'Thank you', 'Sorry'],
            correct: 1
        },
        {
            question: '"Thank you"를 한국어로 올바르게 번역한 것은?',
            options: ['안녕하세요', '미안합니다', '감사합니다', '실례합니다'],
            correct: 2
        },
        {
            question: '"Good morning"의 올바른 번역은?',
            options: ['좋은 밤', '좋은 아침', '좋은 저녁', '좋은 하루'],
            correct: 1
        }
    ],
    intermediate: [
        {
            question: '"I would like to schedule a meeting"의 적절한 번역은?',
            options: [
                '회의를 취소하고 싶습니다',
                '회의를 예약하고 싶습니다',
                '회의에 참석하고 싶습니다',
                '회의록을 보내주세요'
            ],
            correct: 1
        },
        {
            question: '"Please find the attached document"의 비즈니스 번역은?',
            options: [
                '문서를 찾아주세요',
                '첨부된 문서를 확인해 주세요',
                '문서가 분실되었습니다',
                '문서를 보내주세요'
            ],
            correct: 1
        },
        {
            question: '"Due to unforeseen circumstances"의 적절한 번역은?',
            options: [
                '예정된 상황으로 인해',
                '예상치 못한 상황으로 인해',
                '기대되는 상황으로 인해',
                '알려진 상황으로 인해'
            ],
            correct: 1
        }
    ],
    advanced: [
        {
            question: '"The court hereby orders..."의 법률 문서 번역은?',
            options: [
                '법원은 여기서 명령합니다',
                '이에 법원은 명령하는 바입니다',
                '법원이 명령을 기다립니다',
                '법원의 명령이 있었습니다'
            ],
            correct: 1
        },
        {
            question: '"The findings suggest a correlation between..."의 학술 번역은?',
            options: [
                '연구 결과는 ~간의 상관관계를 시사한다',
                '발견물은 ~사이를 연결한다',
                '결과는 ~를 찾았다',
                '연구는 ~를 확인했다'
            ],
            correct: 0
        },
        {
            question: '문학 번역에서 가장 중요하게 고려해야 할 요소는?',
            options: [
                '직역의 정확성',
                '문화적 맥락과 뉘앙스',
                '번역 속도',
                '단어 수 일치'
            ],
            correct: 1
        }
    ]
};

let currentQuiz = [];
let currentQuestionIndex = 0;
let score = 0;

function startLesson(level) {
    currentQuiz = [...quizData[level]];
    currentQuestionIndex = 0;
    score = 0;

    const modal = document.getElementById('quiz-modal');
    const titleEl = document.getElementById('quiz-title');
    const levelNames = {
        beginner: '초급',
        intermediate: '중급',
        advanced: '고급'
    };
    titleEl.textContent = `${levelNames[level]} 번역 퀴즈`;

    modal.style.display = 'block';
    document.getElementById('quiz-container').style.display = 'block';
    document.getElementById('quiz-score').style.display = 'none';

    showQuestion();
}

function showQuestion() {
    const question = currentQuiz[currentQuestionIndex];
    const questionEl = document.getElementById('quiz-question');
    const optionsEl = document.getElementById('quiz-options');
    const resultEl = document.getElementById('quiz-result');
    const nextBtn = document.getElementById('next-quiz-btn');

    questionEl.textContent = `Q${currentQuestionIndex + 1}. ${question.question}`;
    resultEl.textContent = '';
    resultEl.className = 'quiz-result';
    nextBtn.style.display = 'none';

    optionsEl.innerHTML = '';
    question.options.forEach((option, index) => {
        const optionEl = document.createElement('div');
        optionEl.className = 'quiz-option';
        optionEl.textContent = `${index + 1}. ${option}`;
        optionEl.addEventListener('click', () => selectAnswer(index));
        optionsEl.appendChild(optionEl);
    });
}

function selectAnswer(selectedIndex) {
    const question = currentQuiz[currentQuestionIndex];
    const optionsEl = document.getElementById('quiz-options');
    const resultEl = document.getElementById('quiz-result');
    const nextBtn = document.getElementById('next-quiz-btn');
    const options = optionsEl.querySelectorAll('.quiz-option');

    // Disable all options
    options.forEach((opt, index) => {
        opt.style.pointerEvents = 'none';
        if (index === question.correct) {
            opt.classList.add('correct');
        } else if (index === selectedIndex) {
            opt.classList.add('wrong');
        }
    });

    // Show result
    if (selectedIndex === question.correct) {
        score++;
        resultEl.textContent = '정답입니다!';
        resultEl.className = 'quiz-result correct';
    } else {
        resultEl.textContent = `오답입니다. 정답은 "${question.options[question.correct]}" 입니다.`;
        resultEl.className = 'quiz-result wrong';
    }

    // Show next button
    if (currentQuestionIndex < currentQuiz.length - 1) {
        nextBtn.textContent = '다음 문제';
        nextBtn.style.display = 'inline-block';
        nextBtn.onclick = function() {
            currentQuestionIndex++;
            showQuestion();
        };
    } else {
        nextBtn.textContent = '결과 보기';
        nextBtn.style.display = 'inline-block';
        nextBtn.onclick = showFinalScore;
    }
}

function showFinalScore() {
    document.getElementById('quiz-container').style.display = 'none';
    const scoreDiv = document.getElementById('quiz-score');
    const finalScoreEl = document.getElementById('final-score');

    const percentage = Math.round((score / currentQuiz.length) * 100);
    let message = '';

    if (percentage >= 80) {
        message = '훌륭합니다! 다음 단계로 도전해보세요!';
    } else if (percentage >= 60) {
        message = '좋습니다! 조금 더 연습하면 완벽해질 거예요!';
    } else {
        message = '다시 한번 복습하고 도전해보세요!';
    }

    finalScoreEl.innerHTML = `
        <div style="font-size: 3rem; color: var(--primary-color); margin-bottom: 15px;">
            ${score} / ${currentQuiz.length}
        </div>
        <div style="font-size: 1.2rem; margin-bottom: 20px;">
            정답률: ${percentage}%
        </div>
        <p>${message}</p>
        <button class="btn btn-primary" style="margin-top: 20px;" onclick="closeQuizModal()">닫기</button>
    `;

    scoreDiv.style.display = 'block';
}

function closeQuizModal() {
    document.getElementById('quiz-modal').style.display = 'none';
}

// Modal close on X click
document.addEventListener('DOMContentLoaded', function() {
    const closeBtn = document.querySelector('.close-modal');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeQuizModal);
    }

    // Close on outside click
    window.addEventListener('click', function(e) {
        const modal = document.getElementById('quiz-modal');
        if (e.target === modal) {
            closeQuizModal();
        }
    });
});

// =====================
// Contact Form
// =====================
function initContactForm() {
    const form = document.getElementById('contact-form');

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;

        // Simple validation
        if (!name || !email || !subject || !message) {
            alert('모든 필드를 입력해주세요.');
            return;
        }

        // Simulate form submission
        const submitBtn = form.querySelector('button[type="submit"]');
        submitBtn.textContent = '전송 중...';
        submitBtn.disabled = true;

        setTimeout(function() {
            alert('메시지가 성공적으로 전송되었습니다.\n담당자가 빠른 시일 내에 연락드리겠습니다.');
            form.reset();
            submitBtn.textContent = '보내기';
            submitBtn.disabled = false;
        }, 1000);
    });
}

// =====================
// Scroll Effects
// =====================
function initScrollEffects() {
    // Navbar background on scroll
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        }
    });

    // Smooth reveal animation for elements
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Apply to feature cards, category cards, etc.
    const animatedElements = document.querySelectorAll('.feature-card, .category-card, .info-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}
