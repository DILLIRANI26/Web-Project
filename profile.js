window.onload = function(){
    const email = localStorage.getItem("loggedUser");
    const users = JSON.parse(localStorage.getItem("allUsers")) || [];
    const currentUser = users.find(u => u.email === email);
    if(!currentUser){
        alert("Login again");
        window.location.href = "login.html";
        return;
    }

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const careerInput = document.getElementById("career");
    const levelInput = document.getElementById("level");
    const saveBtn = document.getElementById("saveBtn");

    nameInput.value = currentUser.name;
    emailInput.value = currentUser.email;
    careerInput.value = currentUser.course || "";
    levelInput.value = currentUser.level || "";

    if(currentUser.course){
        nameInput.disabled = true;
        emailInput.disabled = true;
        careerInput.disabled = true;
        levelInput.disabled = true;
        saveBtn.style.display = "none";
    }
};
function saveProfile(){
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const career = document.getElementById("career").value;
    const level = document.getElementById("level").value;

    if(name === "" || email === "" || career === "" || level === ""){
        alert("Please fill all fields");
        return;
    }

    let users = JSON.parse(localStorage.getItem("allUsers")) || [];
    const loggedEmail = localStorage.getItem("loggedUser");
    const index = users.findIndex(u => u.email === loggedEmail);

    if(index === -1){
        alert("User not found");
        return;
    }
    if(users[index].course){
        alert("Course already selected. Cannot change.");
        return;
    }

    users[index].name = name;
    users[index].email = email;
    users[index].course = career;
    users[index].level = level;

    if(!users[index].courseProgress){
        users[index].courseProgress = {};
    }
    if(!users[index].courseProgress[career]){
        users[index].courseProgress[career] = {
            completedTasks: 0,
            badges: 0,
            progress: 0
        };
    }

    localStorage.setItem("allUsers", JSON.stringify(users));
    localStorage.setItem("loggedUser", email);
    alert("Profile Saved Successfully!");
    location.reload();
}