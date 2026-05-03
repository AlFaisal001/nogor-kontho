function showMessage(text){
  alert(text);
}
const registerForm = document.getElementById("registerForm");
if(registerForm){
  registerForm.addEventListener("submit", function(e){
    e.preventDefault();
    showMessage("নিবন্ধন সফল হয়েছে! এখন লগইন করুন।");
    window.location.href = "login.html";
  });
}
const loginForm = document.getElementById("loginForm");
if(loginForm){
  loginForm.addEventListener("submit", function(e){
    e.preventDefault();
    showMessage("লগইন সফল হয়েছে!");
    window.location.href = "index.html";
  });
}
const complaintForm = document.getElementById("complaintForm");
if(complaintForm){
  complaintForm.addEventListener("submit", function(e){
    e.preventDefault();
    showMessage("আপনার অভিযোগ জমা হয়েছে!");
    window.location.href = "my-complaints.html";
  });
}
