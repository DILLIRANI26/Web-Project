window.onload = function () {
  const users = JSON.parse(localStorage.getItem("allUsers")) || [];
  const email = localStorage.getItem("loggedUser");

    if (!email) {
      alert("Please login first");
      window.location.href = "login.html";
      return;
    }

  const user = users.find(u => u.email === email);

    if (!user || !user.course) {
      alert("Please select course first");
      window.location.href = "profile.html";
      return;
    }

  const career = user.course.trim();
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

  const tasks = roadmapData[career];
  if (!tasks) return;
  const totalTasks = tasks.length;
  const storageKey = email + "_" + career + "_completedTasks";
  const completedTasks = JSON.parse(localStorage.getItem(storageKey)) || [];
  const completedCount = completedTasks.length;
  const percent = Math.round((completedCount / totalTasks) * 100);

  document.getElementById("tasksCompleted").innerText = completedCount;
  document.getElementById("overallProgress").innerText = percent + "%";
  document.getElementById("activeGoal").innerText = career + " Course";

  const progressData = tasks.map((task, index) => completedTasks.includes(index) ? 100 : 0);
  const colors = tasks.map((task, index) =>
    completedTasks.includes(index)
      ? "#4CAF50"
      : "#ddd" );

  const ctx = document.getElementById("progressChart").getContext("2d");
  new Chart(ctx, {
    type: "bar",
    data: {
      labels: tasks,
      datasets: [{
        label: "Task Completion",
        data: progressData,
        backgroundColor: colors
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true,
          max: 100,
          ticks: {
            stepSize: 10
          }
        }
      },
      plugins: {
        legend: {
          display: false
        }
      }
    }
  });
};