window.onload = function () {
    const loggedUser = localStorage.getItem("loggedUser");

    if (loggedUser) {
        window.location.href = "dashboard.html";
    }
};
function loginUser(){

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    if(email === "" || password === ""){
        alert("Please fill all fields");
        return;
    }
    let users = JSON.parse(localStorage.getItem("allUsers")) || [];
    if(users.length === 0){
        alert("No users found. Please register first.");
        return;
    }
    const validUser = users.find(
        user => user.email === email && user.password === password
    );
    if(!validUser){
        alert("Invalid email or password");
        return;
    }
    localStorage.setItem("loggedUser", validUser.email);
    alert("Login Successful!");
    window.location.href = "dashboard.html";
}
function togglePassword(inputId, icon){

    const input = document.getElementById(inputId);
    if(input.type === "password"){
        input.type = "text";
        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");
    }
    else{
        input.type = "password";
        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");
    }
}