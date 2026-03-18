document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let errorMsg = document.getElementById("errorMsg");

    
    let validEmail = "sharmi2526@gmail.com";
    let validPassword = "harsha2526";

    if (email === validEmail && password === validPassword) {
        alert("Login Successful ");
        window.location.href = "./details.html"; 
    } else {
        errorMsg.textContent = "Invalid Email or Password ";
    }
});
