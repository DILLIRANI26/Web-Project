window.onload = function () {
    const loggedUser = localStorage.getItem("loggedUser");

    if (loggedUser) {
        window.location.href = "dashboard.html";
    }
};
function registerUser(){
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    if(name === "" || email === "" || password === ""){
        alert("Please fill all fields");
        return;
    }
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/i;
    if(!emailPattern.test(email)){
        alert("Please enter a valid email address");
        return;
    }
    const strongPassword =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
    if(!strongPassword.test(password)){
        alert(
          "Password must contain:\n" +
          "• Uppercase\n" +
          "• Lowercase\n" +
          "• Number\n" +
          "• Special character\n" +
          "• Minimum 8 characters"
        );
        return;
    }

    let users = JSON.parse(localStorage.getItem("allUsers")) || [];
    const userExists = users.find(user => user.email === email);
    if(userExists){
        alert("User already exists. Please login.");
        return;
    }
   const newUser = {
    name,
    email,
    password,
    course: "",
    courseProgress: {
    completedTasks: 0,
    badges: 0,
    progress: 0,
    completedTaskIds: []
  }
};
    users.push(newUser);
    localStorage.setItem("allUsers", JSON.stringify(users));
    alert("Registration Successful!");
    window.location.href = "login.html";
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
