window.onload = function(){
    const email = localStorage.getItem("loggedUser");
    if(!email){
        alert("Please login again");
        window.location.href = "login.html";
        return;
    }
    const skills = JSON.parse(
        localStorage.getItem("userSkills_" + email)
    ) || [];
    if(skills.length === 0){
        alert("No skills found. Add skills first.");
        return;
    }
    displaySkillProgress(skills);
    calculateOverallProgress(skills);
};
function displaySkillProgress(skills){
    const container = document.getElementById("skillsProgressList");
    container.innerHTML = "";
    skills.forEach(skill => { const div = document.createElement("div");
        div.className = "skill-item";
        div.innerHTML = `
            <div class="skill-name">
                <span>${skill.name}</span>
                <span>${skill.progress}%</span>
            </div>
            <div class="small-bar">
                <div class="small-fill" style="width:${skill.progress}%"></div>
            </div>
        `;
    container.appendChild(div);
    });
}
function calculateOverallProgress(skills){

    let total = 0;
    skills.forEach(skill => {total += skill.progress; });
    const overall = Math.round(total / skills.length);
    document.getElementById("overallProgress").style.width = overall + "%";
    document.getElementById("overallText").innerText = overall + "%";
}