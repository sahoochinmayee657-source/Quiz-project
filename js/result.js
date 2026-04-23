let score = localStorage.getItem("score");
document.getElementById("score").innerText = "Score: " + score;

function restart(){
  window.location.href = "dashboard.html";
}