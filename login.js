document.addEventListener("DOMContentLoaded", function () {

    let form = document.getElementById("loginForm");
    let emailInput = document.getElementById("email");
    let passwordInput = document.getElementById("password");

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        let email = emailInput.value.trim();
        let password = passwordInput.value.trim();

        if (email === "" || password === "") {
            alert("Fill all fields!");
            return;
        }

        let users = JSON.parse(localStorage.getItem("users")) || [];


        let userExists = users.find(user => user.email === email);

        if (userExists) {
            alert("User already logged in!");
            return;
        }

        let loginUser = {
            email: email,
            password: password
        };

 
        users.push(loginUser);


        localStorage.setItem("users", JSON.stringify(users));

   
        localStorage.setItem("currentUser", JSON.stringify(loginUser));

        alert("Login successful!");

        window.location.href = "./med.html";

    });

});