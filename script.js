const correctAnswers = {
  q1: "a",
  q2: "b",
  q3: "a",
  q4: "a"
};

const quizForm = document.getElementById("quiz-form");
const submitQuizBtn = document.getElementById("submit-quiz");
const resetQuizBtn = document.getElementById("reset-quiz");
const quizResult = document.getElementById("quiz-result");

submitQuizBtn.addEventListener("click", function () {
  let score = 0;
  let attempted = 0;

  Object.keys(correctAnswers).forEach(q => {
    const selected = quizForm.querySelector(`input[name="${q}"]:checked`);
    if (selected) {
      attempted++;
      if (selected.value === correctAnswers[q]) score++;
    }
  });

  if (attempted < 4) {
    quizResult.textContent = "Please answer all questions";
    quizResult.style.color = "#b91c1c";
    return;
  }

  quizResult.style.color = "#166534";

  if (score === 4) quizResult.textContent = `Perfect! ${score}/4`;
  else if(score === 3) quizResult.textContent = `Good! ${score}/4`;
  else if (score === 2) quizResult.textContent = `Nice! ${score}/4`;
  else quizResult.textContent = `You scored ${score}/4. Keep learning`;
});

resetQuizBtn.addEventListener("click", () => {
  quizForm.reset();
  quizResult.textContent = "";
});

const motivationText = document.getElementById("motivation-text");
const motivationStatus = document.getElementById("api-status");
const motivationBtn = document.getElementById("get-motivation");

async function fetchMotivation() {
  motivationStatus.textContent = "Fetching...";
  try {
    const res = await fetch("https://api.adviceslip.com/advice");
    const data = await res.json();
    motivationText.textContent = `"${data.slip.advice}"`;
    motivationStatus.textContent = "Motivation loaded";
  } catch (err) {
    motivationText.textContent = "Something went wrong.";
    motivationStatus.textContent = "Try again";
  }
}

motivationBtn.addEventListener("click", fetchMotivation);

/* ---------------------------
   IMAGE CAROUSEL (NO CAPTIONS)
--------------------------- */
const carouselImages = [
  {
    src: "https://images.unsplash.com/1/type-away-numero-dos.jpg?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKMPYJErPTAD9TQkQ_PkVW5bbCqCOoAzG1MQ&s"
  },
  {
    src: "https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=800"
  }
];

const carouselImgEl = document.getElementById("carousel-image");
const prevBtn = document.getElementById("prev-image");
const nextBtn = document.getElementById("next-image");

let currentIndex = 0;

function updateCarousel() {
  const img = carouselImages[currentIndex];
  carouselImgEl.src = img.src;
}

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + carouselImages.length) % carouselImages.length;
  updateCarousel();
});

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % carouselImages.length;
  updateCarousel();
});

updateCarousel();