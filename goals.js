const courseGoals = {
  "Software Development": [
    { text: "Complete HTML & CSS", days: 7 },
    { text: "Learn JavaScript Basics", days: 14 },
    { text: "Build 2 Mini Projects", days: 21 },
    { text: "Learn Backend (Node/Java)", days: 30 }
  ],

  "Data Science": [
    { text: "Learn Python Basics", days: 7 },
    { text: "Complete Statistics", days: 14 },
    { text: "Practice Pandas & NumPy", days: 21 },
    { text: "Build ML Mini Project", days: 30 }
  ],

  "Cybersecurity": [
    { text: "Learn Networking Basics", days: 7 },
    { text: "Complete Linux Fundamentals", days: 14 },
    { text: "Practice Ethical Hacking", days: 21 },
    { text: "Complete Security Project", days: 30 }
  ],

  "UI/UX Design": [
    { text: "Learn Design Principles", days: 7 },
    { text: "Master Figma Basics", days: 14 },
    { text: "Create Wireframes", days: 21 },
    { text: "Complete Case Study Project", days: 30 }
  ],

  "Digital Marketing": [
    { text: "Learn SEO Basics", days: 7 },
    { text: "Create Social Media Plan", days: 14 },
    { text: "Run Sample Campaign", days: 21 },
    { text: "Analyze Campaign Results", days: 30 }
  ]
};

let goals = [];
window.onload = function(){

  const email = localStorage.getItem("loggedUser");
  const users = JSON.parse(localStorage.getItem("allUsers")) || [];
  const currentUser = users.find(u => u.email === email);

  if(!currentUser){
    alert("Please login again");
    window.location.href = "login.html";
    return;
  }

  const course = currentUser.course;

  if(!course){
    alert("Please select your career interest");
    window.location.href = "profile.html";
    return;
  }

  loadCourseGoals(course);
  displayGoals(course);
};
function loadCourseGoals(course){

  const saved = localStorage.getItem("goals_" + course);
  if(saved){
    goals = JSON.parse(saved);
  }
  else{
    const today = new Date();
    goals = courseGoals[course].map(goal => {
    const deadline = new Date();
    deadline.setDate(today.getDate() + goal.days);

  return {
    text: goal.text,
    deadline: deadline.toISOString().split("T")[0],
    completed:false};
    });
    saveGoals(course);
  }
}
function displayGoals(course){

  const list = document.getElementById("goalsList");
  list.innerHTML = "";
  goals.forEach((goal,index)=>{
  const card = document.createElement("div");
  card.className = "goal-card";
    if(goal.completed) card.classList.add("done");

    card.innerHTML = `
      <div class="goal-header">
        <h3>${goal.text}</h3>
      </div>

      <div class="goal-date">
        ⏳ Complete Before: ${goal.deadline}
      </div>

      <div class="goal-actions">
        <button class="complete"
          onclick="toggleComplete(${index})">
          ✔ Complete
        </button>
      </div>
    `;

    list.appendChild(card);
  });
}
function toggleComplete(i){

  const email = localStorage.getItem("loggedUser");
  const users = JSON.parse(localStorage.getItem("allUsers")) || [];
  const currentUser = users.find(u => u.email === email);

  if(!currentUser) return;
  const course = currentUser.course;
  goals[i].completed = !goals[i].completed;

  saveGoals(course);
  displayGoals(course);
}
function saveGoals(course){
  localStorage.setItem("goals_" + course, JSON.stringify(goals));
}