// Quiz questions - exactly 5
const questions = [
    {
        question: "How many hours did you sleep last night?",
        answers: [
            { text: "8+ hours (living the dream)", points: 0 },
            { text: "6-7 hours (barely functional)", points: 1 },
            { text: "4-5 hours (zombie mode)", points: 2 },
            { text: "What's sleep?", points: 3 }
        ]
    },
    {
        question: "When was the last time you exercised?",
        answers: [
            { text: "Today", points: 0 },
            { text: "This week", points: 1 },
            { text: "This month... maybe?", points: 2 },
            { text: "Does walking to the fridge count?", points: 3 }
        ]
    },
    {
        question: "How's your diet looking?",
        answers: [
            { text: "Balanced meals, chef's kiss", points: 0 },
            { text: "I eat vegetables sometimes", points: 1 },
            { text: "Fast food is a food group, right?", points: 2 },
            { text: "Coffee and regret", points: 3 }
        ]
    },
    {
        question: "What's your stress level?",
        answers: [
            { text: "Zen master vibes", points: 0 },
            { text: "Manageable chaos", points: 1 },
            { text: "Constantly screaming internally", points: 2 },
            { text: "I AM STRESS", points: 3 }
        ]
    },
    {
        question: "How many cups of coffee do you drink daily?",
        answers: [
            { text: "0-1 cup", points: 0 },
            { text: "2-3 cups", points: 1 },
            { text: "4-5 cups", points: 2 },
            { text: "I've lost count", points: 3 }
        ]
    }
];

let currentQuestion = 0;
let totalScore = 0;

// DOM elements
const startScreen = document.getElementById('startScreen');
const quizScreen = document.getElementById('quizScreen');
const resultsScreen = document.getElementById('resultsScreen');
const startBtn = document.getElementById('startBtn');
const restartBtn = document.getElementById('restartBtn');
const questionText = document.getElementById('questionText');
const answersContainer = document.getElementById('answersContainer');
const resultTitle = document.getElementById('resultTitle');
const resultDescription = document.getElementById('resultDescription');

// Start quiz
startBtn.addEventListener('click', function() {
    startScreen.classList.remove('active');
    quizScreen.classList.add('active');
    showQuestion();
});

// Show current question
function showQuestion() {
    const question = questions[currentQuestion];
    questionText.textContent = question.question;
    answersContainer.innerHTML = '';
    
    question.answers.forEach(function(answer) {
        const button = document.createElement('button');
        button.className = 'answer-btn';
        button.textContent = answer.text;
        button.addEventListener('click', function() {
            selectAnswer(answer.points);
        });
        answersContainer.appendChild(button);
    });
}

// Handle answer selection
function selectAnswer(points) {
    totalScore += points;
    currentQuestion++;
    
    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
}

// Show results
function showResults() {
    quizScreen.classList.remove('active');
    resultsScreen.classList.add('active');
    
    if (totalScore <= 3) {
        resultTitle.textContent = "You're Barely Cooked!";
        resultDescription.textContent = "You're doing great! You're managing life like a pro. Keep up the good work and maintain those healthy habits.";
    } else if (totalScore <= 7) {
        resultTitle.textContent = "Medium-Rare Cooked";
        resultDescription.textContent = "You're getting a bit crispy around the edges. Time to reassess some habits before things get too toasty.";
    } else if (totalScore <= 11) {
        resultTitle.textContent = "Well-Done Cooked";
        resultDescription.textContent = "You're definitely feeling the heat. It's time to make some serious lifestyle changes before you burn out completely.";
    } else {
        resultTitle.textContent = "COMPLETELY COOKED";
        resultDescription.textContent = "You're burnt to a crisp! Take a step back, rest, and prioritize your well-being. Your body and mind are begging for a break.";
    }
}

// Restart quiz
restartBtn.addEventListener('click', function() {
    currentQuestion = 0;
    totalScore = 0;
    resultsScreen.classList.remove('active');
    startScreen.classList.add('active');
});
