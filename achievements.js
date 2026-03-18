window.onload = function(){
    const email = localStorage.getItem("loggedUser");
    const users = JSON.parse(localStorage.getItem("allUsers")) || [];
    const user = users.find(u => u.email === email);
    if(!user){
        alert("Please login again");
        window.location.href = "login.html";
        return;
    }

    const career = user.course;
    if(!career){
        alert("Please select your career first");
        window.location.href = "profile.html";
        return;
    }
    const storageKey = email + "_" + career + "_completedTasks";
    const completedTasks = JSON.parse(localStorage.getItem(storageKey)) || [];
    const completed = completedTasks.length;
    calculateBadges(completed);
};
function calculateBadges(completed){
    const container = document.getElementById("badgesContainer");
    container.innerHTML = "";
    const badges = [
        {
            name: "First Step",
            icon: "🥉",
            desc: "Complete 1 task",
            unlocked: completed >= 1
        },

        {
            name: "Getting Started",
            icon: "🥈",
            desc: "Complete 2 tasks",
            unlocked: completed >= 2
        },

        {
            name: "Achiever",
            icon: "🥇",
            desc: "Complete 3 tasks",
            unlocked: completed >= 3
        },

        {
            name: "Hard Worker",
            icon: "🏅",
            desc: "Complete 5 tasks",
            unlocked: completed >= 5
        },

        {
            name: "Champion",
            icon: "🏆",
            desc: "Complete 10 tasks",
            unlocked: completed >= 10
        }

    ];

    badges.forEach(badge => {

        const div = document.createElement("div");
        div.className = "badge";

        if(!badge.unlocked){
            div.classList.add("locked");
        }

        div.innerHTML = `
            <div class="badge-icon">${badge.icon}</div>
            <h3>${badge.name}</h3>
            <p>${badge.desc}</p>
            <strong>${badge.unlocked ? "Unlocked ✔" : "Locked 🔒"}</strong>`;

        container.appendChild(div);
    });
}