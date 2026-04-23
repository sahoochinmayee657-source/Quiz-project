function getUsers(){
  return JSON.parse(localStorage.getItem("users")) || [];
}

function saveUsers(users){
  localStorage.setItem("users", JSON.stringify(users));
}

function checkAuth(){
  if(!localStorage.getItem("isLoggedIn")){
    window.location.href = "index.html";
  }
}

function logout(){
  localStorage.clear();
  window.location.href = "index.html";
}