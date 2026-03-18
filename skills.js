let skills = []
window.onload = function () {
  currentUserEmail = localStorage.getItem("loggedUser");
  if (!currentUserEmail) {
    alert("Please login again");
    window.location.href = "login.html";
    return;
  }
  skills = JSON.parse(
    localStorage.getItem("userSkills_" + currentUserEmail)
  ) || [];

  displaySkills();
};
function saveSkills() {
  localStorage.setItem(
    "userSkills_" + currentUserEmail,
    JSON.stringify(skills)
  );
}
function addSkill() {
  const input = document.getElementById("skillInput");
  const name = input.value.trim();

  if (name === "") {
    alert("Enter a skill");
    return;
  }
  skills.push({ name, progress: 0 });
  saveSkills();   
  input.value = "";
  displaySkills();
}
function displaySkills() {
  const list = document.getElementById("skillsList");
  list.innerHTML = "";
  skills.forEach((skill, index) => {
    const card = document.createElement("div");
    card.className = "skill-card";
    card.innerHTML = `
      <div class="skill-header">
        <h3>${skill.name}</h3>
        <span>${skill.progress}%</span>
      </div>

      <div class="progress-bar">
        <div class="progress" style="width:${skill.progress}%"></div>
      </div>

      <div class="skill-actions">
        <button class="up" onclick="increase(${index})">+10%</button>
        <button class="down" onclick="decrease(${index})">-10%</button>
        <button class="delete" onclick="removeSkill(${index})">Delete</button>
      </div>
    `;

    list.appendChild(card);
  });
}
function increase(i) {
  if (skills[i].progress < 100) {
    skills[i].progress += 10;
     saveSkills();
    displaySkills();
  }
}
function decrease(i) {
  if (skills[i].progress > 0) {
    skills[i].progress -= 10;
     saveSkills();
    displaySkills();
  }
}
function removeSkill(i) {
  skills.splice(i, 1);
   saveSkills();
  displaySkills();
}