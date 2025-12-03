// QUIZ DATA + 1 MORE QUESTION ADDED
var quiz = [
  {
    question: "1: What is a correct syntax for assigning a value?",
    option1: "x : 5",
    option2: "x = 5",
    option3: "x == 5",
    option4: "x -> 5",
    answer: "x = 5",
  },
  {
    question: "2: Which one is NOT a legal variable name?",
    option1: "FirstName",
    option2: "$FirstName",
    option3: "_FirstName",
    option4: "-FirstName",
    answer: "-FirstName",
  },
  {
    question: "3: JavaScript variable names are case-insensitive?",
    option1: "True",
    option2: "False",
    option3: "Sometimes",
    option4: "Depends",
    answer: "False",
  },
  {
    question: "4: Keyword used to define a function?",
    option1: "def",
    option2: "func",
    option3: "function",
    option4: "Function",
    answer: "function",
  },
  {
    question: "5: Which loop runs at least once?",
    option1: "for loop",
    option2: "while loop",
    option3: "do…while loop",
    option4: "for…of loop",
    answer: "do…while loop",
  },
  {
    question: "6: Which symbol is used for single-line comment?",
    option1: "//",
    option2: "/* */",
    option3: "&lt;!-- --&gt",
    option4: "**",
    answer: "//",
  },
];

// DOM ITEMS
var container = document.getElementsByClassName("container")[0];
var loginCard = document.getElementById("loginCard");
var quizArea = document.getElementById("quizArea");
var questions = document.getElementById("questions");
var nextBtn = document.getElementById("nextBtn");

var index = 0;
var score = 0;

// LOGIN FUNCTION
function startQuiz() {
  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var password = document.getElementById("password").value.trim();

  if (!name || !email || !password) {
  Swal.fire({
    icon: "warning",
    title: "Missing Information",
    text: "Please fill all fields before starting the quiz!",
    confirmButtonColor: "#3085d6",
  });
  return;
}


  loginCard.classList.add("d-none");
  quizArea.classList.remove("d-none");

  displayQuiz();
}

// QUIZ DISPLAY FUNCTION
function displayQuiz() {
  if (index === quiz.length - 1) nextBtn.innerHTML = "Submit";

  if (!quiz[index]) {
    var percentage = (score / quiz.length) * 100;

    if (percentage >= 50) {
      container.innerHTML = `
        <div class="card text-center p-4 congrats">
          🎉 Congratulations! 🎉<br>
          Your Score: <b>${score}/ ${quiz.length}<br>
          <button class="btn myBtn1" onclick="restartQuiz()">Retake Quiz</button>
        </div>
      `;
    } else {
      container.innerHTML = `
        <div class="card text-center p-4">
          <h3>❌ Try Again</h3>
          <p>Your Score: <b>${score}/ ${quiz.length}</p>
          <button class="btn btn-danger" onclick="restartQuiz()">Retake Quiz</button>
        </div>
      `;
    }
    return;
  }

  questions.innerHTML = `
  <div id="timerBox" class="mb-3">
    Time Left: <span id="timer">30</span>s
  </div>
    <div id="question">${quiz[index].question}</div>

    <ul class="list-group">
      ${[1, 2, 3, 4]
        .map(
          (n) => `
      <li class="list-group-item">
        <input onclick="nextEnabled()" 
          class="form-check-input me-1"
          type="radio"
          name="listGroupRadio"
          value="${quiz[index]["option" + n]}"
          id="option${n}"
        />
        <label class="form-check-label" for="option${n}">
          ${quiz[index]["option" + n]}
        </label>
      </li>`
        )
        .join("")}
    </ul>
  `;

  nextBtn.disabled = true;
  index++;
  startTimer();
}
var timeLeft = 30;
var timerInterval;

function startTimer() {
  clearInterval(timerInterval);

  timeLeft = 30; // restart for each question
  document.getElementById("timer").innerText = timeLeft;

  timerInterval = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").innerText = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      nextBtn.disabled = false; // allow next question
      displayQuiz(); // auto move to next question
    }
  }, 1000);
}

// ENABLE NEXT BUTTON + SCORE CHECK
function nextEnabled() {
  nextBtn.disabled = false;

  var options = document.getElementsByClassName("form-check-input");

  for (var i = 0; i < options.length; i++) {
    if (options[i].checked) {
      if (options[i].value === quiz[index - 1].answer) {
        score++;
      }
    }
  }
}

// RETAKE WITHOUT LOGIN
function restartQuiz() {
  index = 0;
  score = 0;

  container.innerHTML = `
    <div class="container d-flex">
      <div id="quizArea" class="">
        <h1 class=" heading">JavaScript Quiz</h1>
        <div id="questions" class="card p-4"></div>
        <button id="nextBtn" onclick="displayQuiz()" disabled class="btn myBtn1 mt-3">Next</button>
      </div>
    </div>
  `;

  quizArea = document.getElementById("quizArea");
  questions = document.getElementById("questions");
  nextBtn = document.getElementById("nextBtn");

  displayQuiz();
}
