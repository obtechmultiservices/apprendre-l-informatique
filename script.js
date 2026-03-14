const quizzes = {
  windows: [
    {
      question: "Quel est le rôle du bouton 'Démarrer' dans Windows ?",
      options: ["Ouvrir le menu principal", "Éteindre l'ordinateur", "Lancer Word"],
      answer: 0
    },
    {
      question: "Quel raccourci permet de copier un texte ?",
      options: ["Ctrl + C", "Ctrl + V", "Ctrl + X"],
      answer: 0
    }
  ],
  word: [
    {
      question: "Quel onglet permet de changer la police ?",
      options: ["Accueil", "Insertion", "Révision"],
      answer: 0
    },
    {
      question: "Quel format de fichier est natif à Word ?",
      options: [".docx", ".xlsx", ".pptx"],
      answer: 0
    }
  ],
  excel: [
    {
      question: "Quelle formule additionne une colonne ?",
      options: ["=SOMME()", "=MOYENNE()", "=MAX()"],
      answer: 0
    },
    {
      question: "Quel est le séparateur de cellules dans Excel ?",
      options: ["Colonnes et lignes", "Paragraphes", "Pages"],
      answer: 0
    }
  ]
};

let currentQuiz = [];
let currentIndex = 0;
let score = 0;

function startQuiz(course) {
  currentQuiz = quizzes[course];
  currentIndex = 0;
  score = 0;
  document.getElementById("quiz-title").innerText = "Quiz " + course.toUpperCase();
  document.getElementById("result").innerText = "";
  showQuestion();
}

function showQuestion() {
  const container = document.getElementById("quiz-container");
  container.innerHTML = "";
  const q = currentQuiz[currentIndex];
  const div = document.createElement("div");
  div.classList.add("quiz-question");
  div.innerHTML = `<h3>${q.question}</h3>`;
  q.options.forEach((opt, i) => {
    div.innerHTML += `
      <label class="quiz-option">
        <input type="radio" name="q${currentIndex}" value="${i}"> ${opt}
      </label>
    `;
  });
  container.appendChild(div);
  document.getElementById("next-btn").style.display = "block";
  document.getElementById("next-btn").innerText = currentIndex === currentQuiz.length - 1 ? "Terminer" : "Suivant";
}

function nextQuestion() {
  const selected = document.querySelector(`input[name="q${currentIndex}"]:checked`);
  if (selected && parseInt(selected.value) === currentQuiz[currentIndex].answer) {
    score++;
  }
  currentIndex++;
  if (currentIndex < currentQuiz.length) {
    showQuestion();
  } else {
    document.getElementById("quiz-container").innerHTML = "";
    document.getElementById("next-btn").style.display = "none";
    document.getElementById("result").innerText = `Votre score final : ${score}/${currentQuiz.length}`;
  }
}
