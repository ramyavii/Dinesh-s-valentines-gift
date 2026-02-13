let step = 1;

function startQuestions() {
    document.getElementById("welcome").style.display = "none";
    document.getElementById("quiz").style.display = "block";
}

function nextQuestion() {
    step++;

    const question = document.getElementById("question");
    const subtitle = document.getElementById("subtitle");
    const image = document.getElementById("mainImage");

    if (step === 2) {
        question.innerText = "Question 2 😘";
        subtitle.innerText = "Who says sorry first? 🥺";
        image.src = "img2.jpeg";
    }

    else if (step === 3) {
        question.innerText = "Question 3 💕";
        subtitle.innerText = "Who loves more? 😏";
        image.src = "img3.jpeg";
    }

    else {
        question.innerText = "Happy Valentine’s Day ❤️";
        subtitle.innerText = "You are my favorite person forever 💖";
        image.src = "img5.jpeg";
    }
}
