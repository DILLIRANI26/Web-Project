const roadmapData = {  
 "Software Development": [ 
    "Learn Java / Python Basics", 
    "Practice 30 Basic Programs",
    "Understand OOP Concepts", 
    "Solve 50 DSA Problems", 
    "Build Responsive HTML/CSS Website",
    "Create JavaScript Mini Project",
    "Learn SQL & Write 25 Queries",
    "Use Git & Push Projects to GitHub", 
    "Build Fullstack Mini Project",
    "Prepare Resume & Interview Questions" 
      ],

  "Data Science": [ 
    "Learn Python Basics",
    "Practice NumPy & Pandas", 
    "Work on Dataset Cleaning", 
    "Learn Statistics Basics", 
    "Create Data Visualizations",
    "Learn SQL for Data Analysis",
    "Build ML Model", 
    "Participate in Kaggle",
    "Create Portfolio Project", 
    "Prepare Presentation" 
  ],

   "Cybersecurity": [ 
    "Learn Networking Fundamentals",
    "Install Kali Linux", 
    "Practice Linux Commands", 
    "Learn Ethical Hacking Basics", 
    "Practice Nmap Scanning", 
    "Understand Web Vulnerabilities", 
    "Solve CTF Challenges", 
    "Learn Cryptography Basics", 
    "Create Security Report", 
    "Study Certification Topics"
   ],

     "UI/UX Design": [ 
      "Learn Design Principles", 
      "Study Typography & Colors",
      "Create Wireframes", 
      "Design UI in Figma", 
      "Redesign Existing App", 
      "Create Prototype", 
      "Conduct Usability Testing", 
      "Write Case Study", 
      "Build Portfolio", 
      "Publish on Behance" 
    ], 
    
    "Digital Marketing": [
       "Learn Marketing Basics", 
       "Practice Keyword Research", 
       "SEO Optimization", 
       "Create Social Media Plan",
       "Design Promotional Content",
       "Draft Email Campaign", 
       "Run Sample Ad Campaign", 
       "Analyze with Google Analytics", 
       "Competitor Analysis", 
       "Build Marketing Portfolio" 
      ]
};

window.onload = function () {

  const users = JSON.parse(localStorage.getItem("allUsers")) || [];
  const email = localStorage.getItem("loggedUser");
  const user = users.find(u => u.email === email);
  const career = user.course.trim();
  const tasks = roadmapData[career];
  const totalTasks = tasks.length;
  const storageKey = email + "_" + career + "_completedTasks";

  let completedTasks =
    JSON.parse(localStorage.getItem(storageKey)) || [];

  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {

    const div = document.createElement("div");
    div.className = "task-card";
    const span = document.createElement("span");
    span.innerText = task;
    const button = document.createElement("button");

    if (completedTasks.includes(index)) {
      span.style.textDecoration = "line-through";
      span.style.color = "gray";
      button.innerText = "Completed";
      button.disabled = true;
    } else {

      button.innerText = "Done";
      button.addEventListener("click", function () {

        span.style.textDecoration = "line-through";
        span.style.color = "gray";
        button.innerText = "Completed";
        button.disabled = true;

        completedTasks.push(index);

        localStorage.setItem( storageKey, JSON.stringify(completedTasks) );
        updateProgress();
      });
    }

    div.appendChild(span);
    div.appendChild(button);
    taskList.appendChild(div);
  });

  updateProgress();

  function updateProgress() {
    const percent = Math.round((completedTasks.length / totalTasks) * 100);
    document.getElementById("progressText").innerText = percent + "% Completed";
    document.getElementById("progressFill").style.width = percent + "%";
  }
};