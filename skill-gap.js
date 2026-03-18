const requiredSkillsData = {
  "Software Development": [

    { type: "any", skills: ["Java", "Python", "C", "C++"] },
     "Data Structures & Algorithms",
    "Web Development",
    "SQL",
    "Version Control (Git)"
  ],

    "Data Science": [
        "Python",
        "Statistics",
        "Machine Learning",
        "SQL",
        "Data Visualization"
    ],

    "Cybersecurity": [
        "Networking",
        "Linux",
        "Ethical Hacking",
        "Cryptography",
        "Security Tools"
    ],

    "UI/UX Design": [
        "Design Principles",
        "Wireframing",
        "Prototyping",
        "Design Tools (Figma, Adobe XD)",
        "User Research"
    ],
    
    "Digital Marketing": [
        "SEO",
        "Content Marketing",
        "Social Media Marketing",
        "Email Marketing",
        "Google Analytics"
    ],
};

window.onload = function(){
    const email = localStorage.getItem("loggedUser");
    const users = JSON.parse(localStorage.getItem("allUsers")) || [];
    const currentUser = users.find(u => u.email === email);
    if(!currentUser){
        alert("Please login again");
        window.location.href = "login.html";
        return;
    }
    const career = currentUser.course;
    if(!career){
        alert("Please select your career interest");
        window.location.href = "profile.html";
        return;
    }
    document.getElementById("careerTitle").innerText = career + " Skill Gap Analysis";
    const storedSkills = JSON.parse(localStorage.getItem("userSkills_" + email)) || [];
    const userSkills = storedSkills.map(skill => skill.name.toLowerCase());
    const requiredSkills = requiredSkillsData[career] || [];
    displayRequiredSkills(requiredSkills);
    displayList("userSkills", userSkills);

    const missing = [];
    requiredSkills.forEach(group => {
    if (group.type === "any") {
        const hasOne = group.skills.some(skill =>
        userSkills.includes(skill.toLowerCase()) );
    if (!hasOne) {
        missing.push( "Any one of: " + group.skills.join(", ") );
        }
    }
    else if (typeof group === "string") {
        if (!userSkills.includes(group.toLowerCase())) {
            missing.push(group);
        }
    }
    });
    displayMissing("missingSkills", missing); 
    if (missing.length > 0) {
    alert("⚠ You are missing these skills:\n" +  "\n So you can learn these skills......" + "\n " + missing.join("\n") );
}
};
function displayList(elementId, items){
    const ul = document.getElementById(elementId);
    ul.innerHTML = "";
    items.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        ul.appendChild(li);
    });
}
function displayMissing(elementId, items){
    const ul = document.getElementById(elementId);
    ul.innerHTML = "";
    if(items.length === 0){
        ul.innerHTML = "<li>🎉 No Skill Gap! Great Job!</li>";
        return;
    }
    items.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        li.classList.add("missing");
        ul.appendChild(li);
    });
}
function displayRequiredSkills(requiredSkills){
    const ul = document.getElementById("requiredSkills");
    ul.innerHTML = "";
    requiredSkills.forEach(group => {
        const li = document.createElement("li");
        if (group.type === "any") {
            li.textContent =
                "Any one of: " + group.skills.join(", ");
        }
        else if (group.type === "mandatory") {
            li.textContent =
                "Mandatory: " + group.skills.join(", ");
        }
        else {
            li.textContent = group;
        }
    ul.appendChild(li);
    });
}