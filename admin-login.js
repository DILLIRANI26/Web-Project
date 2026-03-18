function adminLogin(){

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    if(email === "admin@gmail.com" && password === "1234"){

        localStorage.setItem("admin", "true");
        alert("Admin Login Successful");
        window.location.href = "admin-dashboard.html";

    }else{
        alert("Invalid admin credentials");
    }
}
function togglePassword(inputId, icon){

    const input = document.getElementById(inputId);
    if(input.type === "password"){
        input.type = "text";
        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");
    }else{
        input.type = "password";
        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");
    }
}