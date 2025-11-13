const questions = [
    {
        question: "What does HTML stand for?",
        answers: [
            { text: "Hyper Text Markup Language", correct: true },
            { text: "High Tech Modern Language", correct: false },
            { text: "Hyper Tool Multi Language", correct: false },
            { text: "Home Tool Markup Language", correct: false },
        ]
    },
    {
        question: "What is the primary purpose of CSS?",
        answers: [
            { text: "To define the structure of a webpage", correct: false },
            { text: "To add interactivity to a webpage", correct: false },
            { text: "To style and design a webpage", correct: true },
            { text: "To manage the website database", correct: false },
        ]
    },
    {
        question: "Which type of language is JavaScript?",
        answers: [
            { text: "It needs compilation", correct: false },
            { text: "Server-side language only", correct: false },
            { text: "It is interpreted by the browser", correct: true },
            { text: "Only used for animations", correct: false },
        ]
    },
    {
        question: "Which HTML tag is used for the largest main heading?",
        answers: [
            { text: "<head>", correct: false },
            { text: "<h6>", correct: false },
            { text: "<h1>", correct: true },
            { text: "<heading>", correct: false },
        ]
    },
    {
        question: "Which is the correct way to declare a variable in JavaScript (before ES6)?",
        answers: [
            { text: "variable x;", correct: false },
            { text: "var x;", correct: true },
            { text: "v x;", correct: false },
            { text: "string x;", correct: false },
        ]
    },
    {
        question: "Which CSS property is used to change the text color?",
        answers: [
            { text: "background-color", correct: false },
            { text: "text-color", correct: false },
            { text: "color", correct: true },
            { text: "font-color", correct: false },
        ]
    },
    {
        question: "Which HTML tag is used to embed an image?",
        answers: [
            { text: "<pic>", correct: false },
            { text: "<img>", correct: true },
            { text: "<image>", correct: false },
            { text: "<src>", correct: false },
        ]
    },
    {
        question: "What is the difference between '==' and '===' in JavaScript?",
        answers: [
            { text: "'==' checks value, '===' checks both value and type", correct: true },
            { text: "'===' checks value, '==' checks both value and type", correct: false },
            { text: "They are the same; no difference", correct: false },
            { text: "'==' is for numbers only, '===' is for strings only", correct: false },
        ]
    },
    {
        question: "In CSS, what does the 'box-sizing: border-box;' property do?",
        answers: [
            { text: "It adds a border to the element", correct: false },
            { text: "It changes the box shape to a circle", correct: false },
            { text: "It includes padding and border in the element's total width/height", correct: true },
            { text: "It removes the box shadow", correct: false },
        ]
    }
];


const quiz = document.querySelector('.quiz')

let currentQuestionIndex = 0;
let score = 0;

function showQuestion() {
    if (currentQuestionIndex >= questions.length) {
        quiz.innerHTML = `<h1>Your Score: ${score} / ${questions.length}</h1>`;
        const retryButton = document.createElement('button');
        retryButton.textContent = 'Retry Quiz';
        retryButton.classList.add('retryButton');
        quiz.appendChild(retryButton);
        retryButton.addEventListener('click', () => {
            currentQuestionIndex = 0;
            score = 0;
            showQuestion();
        });
        return;
    }
    const currentQuestion = questions[currentQuestionIndex];
    quiz.innerHTML = `<h1>${currentQuestion.question}</h1>
        <span class="options">
        </span>
        <button class="nextButton" style="display:none;">Next</button>`;
        currentQuestion.answers.forEach(answer => {
                const button = document.createElement('button')
                button.textContent = answer.text
                document.querySelector('.options').appendChild(button);
        })
        handleAnswerSelection()
}
showQuestion();
function handleAnswerSelection() {
    document.querySelectorAll('.options button').forEach(button => {
    button.addEventListener('click', () => {
        const currentQuestion = questions[currentQuestionIndex];
        const selectedAnswer = button.textContent;
        const answerObj = currentQuestion.answers.find(ans => ans.text === selectedAnswer);
        if (answerObj.correct) {
            score++;
            button.style.backgroundColor = 'green';
        }else{
            button.style.backgroundColor = 'red';
            buttons = document.querySelectorAll('.options button');
            buttons.forEach(btn => {
                const ansObj = currentQuestion.answers.find(ans => ans.text === btn.textContent);
                if(ansObj.correct){
                    btn.style.backgroundColor = 'green';
                }
            })
        }
        const nextButton = document.querySelector('.nextButton');
        nextButton.style.display = 'block';
        nextButton.addEventListener('click', () => {
            currentQuestionIndex++;
            showQuestion();
        })
    })
}) 
}