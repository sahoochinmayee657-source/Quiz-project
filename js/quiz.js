checkAuth();

let index = 0;
let score = 0;

function loadQuestion(){
  let q = quizData[index];
  document.getElementById("question").innerText = q.question;

  let optionsHTML = "";
  q.options.forEach(opt => {
    optionsHTML += `<button onclick="selectAnswer('${opt}')">${opt}</button>`;
  });

  document.getElementById("options").innerHTML = optionsHTML;
}

function selectAnswer(answer){
  if(answer === quizData[index].correct){
    score++;
  }
}

function nextQuestion(){
  index++;
  if(index < quizData.length){
    loadQuestion();
  } else {
    localStorage.setItem("score", score);
    window.location.href = "result.html";
  }
}

loadQuestion();