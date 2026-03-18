window.onload = function(){
    const email = localStorage.getItem("loggedUser");
    const users = JSON.parse(localStorage.getItem("allUsers")) || [];
    const user = users.find(u => u.email === email);

    if(!user){
        alert("Login again");
        window.location.href = "login.html";
        return;
    }

    document.getElementById("welcomeText").innerText = "Welcome, " + user.name;
    const course = user.course || "-";
    document.getElementById("activeGoal").innerText = course;

    if(course === "-") return;

    const storageKey = email + "_" + course + "_completedTasks";
    const completedTasks = JSON.parse(localStorage.getItem(storageKey)) || [];
    const completedCount = completedTasks.length;
    const totalTasks = 10;
    const percent = Math.round((completedCount / totalTasks) * 100);
    let badgeCount = 0;

    if(completedCount >= 1) badgeCount++;
    if(completedCount >= 2) badgeCount++;
    if(completedCount >= 3) badgeCount++;
    if(completedCount >= 5) badgeCount++;
    if(completedCount >= 10) badgeCount++;

    document.getElementById("overallProgress").innerText = percent + "%";
    document.getElementById("completedTasks").innerText = completedCount + " Tasks";
    document.getElementById("badges").innerText = badgeCount + " Badges";
};

function logout(){
    localStorage.removeItem("loggedUser");
    alert("Logged out successfully");
    window.location.href = "login.html";
}