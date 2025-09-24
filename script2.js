document.addEventListener("DOMContentLoaded", () => {
  const quizContainer = document.querySelector(".quiz-container");
  const questionBox = document.querySelector(".question-box");
  const nextBtn = document.querySelector("#next-btn");
  const resultBox = document.querySelector(".result-box");

  const questions = [
    {
      question: "What is your skin type?",
      options: ["Dry", "Oily", "Combination", "Sensitive", "Normal"]
    },
    {
      question: "What is your main skin concern?",
      options: ["Acne", "Hyperpigmentation", "Aging", "Dryness", "Redness"]
    },
    {
      question: "What is your skincare goal?",
      options: ["Glow", "Hydration", "Clear Skin", "Even Tone", "Anti-Aging"]
    }
  ];

  let currentQuestion = 0;
  let answers = [];

  function showQuestion(index) {
    const q = questions[index];
    questionBox.innerHTML = `
      <h2>${q.question}</h2>
      <div class="options">
        ${q.options
          .map(
            (opt, i) =>
              `<label><input type="radio" name="option" value="${opt}" /> ${opt}</label>`
          )
          .join("")}
      </div>
    `;
  }

  nextBtn.addEventListener("click", () => {
    const selected = document.querySelector('input[name="option"]:checked');
    if (!selected) {
      alert("Please select an option before continuing.");
      return;
    }

    answers.push(selected.value);
    currentQuestion++;

    if (currentQuestion < questions.length) {
      showQuestion(currentQuestion);
    } else {
      quizContainer.style.display = "none";
      resultBox.style.display = "block";
      resultBox.innerHTML = `
        <h2>Your Personalized Skin Profile</h2>
        <p><strong>Skin Type:</strong> ${answers[0]}</p>
        <p><strong>Main Concern:</strong> ${answers[1]}</p>
        <p><strongGoal:</strong> ${answers[2]}</p>
        <p>✨ Based on your answers, we’ll recommend products that hydrate, treat ${answers[1].toLowerCase()}, and help you achieve your goal of ${answers[2].toLowerCase()}.</p>
        <a href="#" class="shop-btn">View Recommendations</a>
      `;
    }
  });

  showQuestion(currentQuestion);
});
