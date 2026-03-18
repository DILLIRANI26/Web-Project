const resourcesData = {
  "Software Development":[
    { title:"Java Full Course", type:"Course",
      link:"https://www.youtube.com/results?search_query=java+full+course" },

    { title:"Web Development Bootcamp", type:"Course",
      link:"https://www.freecodecamp.org" },

    { title:"SQL Tutorial", type:"Video",
      link:"https://www.youtube.com/results?search_query=sql+tutorial" },

    { title:"Data Structures & Algorithms", type:"Video",
      link:"https://www.youtube.com/results?search_query=data+structures+and+algorithms+tutorial" },

    { title:"Frameworks Overview", type:"Article",
      link:"https://www.geeksforgeeks.org/top-10-web-development-frameworks-in-2024/" },

    { title:"Git & GitHub Tutorial", type:"Video",
      link:"https://www.youtube.com/results?search_query=git+github+tutorial" }
  ],

  "Data Science":[
    { title:"Python for Data Science", type:"Course",
      link:"https://www.youtube.com/results?search_query=python+data+science" },

    { title:"Statistics Crash Course", type:"Video",
      link:"https://www.youtube.com/results?search_query=statistics+crash+course" },

    { title:"Numpy & Pandas Tutorial", type:"Video",
      link:"https://www.youtube.com/results?search_query=numpy+pandas+tutorial" },

    { title:"SQL for Data Science", type:"Video",
      link:"https://www.youtube.com/results?search_query=sql+for+data+science" },

    { title:"Machine Learning Crash Course", type:"Course",
      link:"https://developers.google.com/machine-learning/crash-course" },

    { title:"Kaggle", type:"Website",
      link:"https://www.kaggle.com" }
  ],

  "Cybersecurity":[
    { title:"Ethical Hacking Course", type:"Course",
      link:"https://www.youtube.com/results?search_query=ethical+hacking+course" },

    { title:"Networking Basics", type:"Video",
      link:"https://www.youtube.com/results?search_query=networking+basics" },

    { title:"Linux for Beginners", type:"Video",
      link:"https://www.youtube.com/results?search_query=linux+for+beginners" },

    { title:"Cryptography Explained", type:"Video",
      link:"https://www.youtube.com/results?search_query=cryptography+explained" },

    { title:"Advanced Threats Analysis", type:"Course",
      link:"https://www.coursera.org/learn/advanced-threats-analysis" },

    { title:"OWASP", type:"Website",
      link:"https://owasp.org" }
  ],

  "UI/UX Design":[
    { title:"UI/UX Design Course", type:"Course",
      link:"https://www.youtube.com/results?search_query=ui+ux+design+course" },

    { title:"Design Principles", type:"Video",
      link:"https://www.youtube.com/results?search_query=design+principles" },

    { title:"Wireframing & Prototyping", type:"Video",
      link:"https://www.youtube.com/results?search_query=wireframing+and+prototyping+tutorial" },

    { title:"Advanced UX Concepts", type:"Course",
      link:"https://www.coursera.org/learn/advanced-ux-concepts" }
  ],

  "Digital Marketing":[
    { title:"Digital Marketing Course", type:"Course",
      link:"https://www.youtube.com/results?search_query=digital+marketing+course" },

    { title:"Email Marketing Tutorial", type:"Video",
      link:"https://www.youtube.com/results?search_query=email+marketing+tutorial" },

    { title:"Google Analytics Guide", type:"Article",
      link:"https://support.google.com/analytics/answer/1008015?hl=en" },

    { title:"Marketing Automation Overview", type:"Video",
      link:"https://www.youtube.com/results?search_query=marketing+automation+overview" }
  ]
};

let currentResources = [];
window.onload = function(){
  const loggedEmail = localStorage.getItem("loggedUser");
  const users = JSON.parse(localStorage.getItem("allUsers")) || [];
  const currentUser = users.find(u => u.email === loggedEmail);
  if(!currentUser || !currentUser.course){
    alert("Please select your career interest");
    window.location.href = "profile.html";
    return;
  }

  const career = currentUser.course;
  document.getElementById("careerTitle").innerText = career + " Resources";
  currentResources = resourcesData[career] || [];
  displayResources(currentResources);
};
function displayResources(list){
  const container = document.getElementById("resourcesList");
  container.innerHTML = "";

  if(list.length === 0){
    container.innerHTML = "<p>No resources found</p>";
    return;
  }
  list.forEach(res => {
    const card = document.createElement("div");
    card.className = "resource-card";
    card.innerHTML = `  <h3>${res.title}</h3>
      <span class="resource-type">${res.type}</span>
      <a href="${res.link}" target="_blank" class="open-btn"> Open Resource </a>`;
    container.appendChild(card);
  });
}
function filterResources(){
  const type = document.getElementById("typeFilter").value;
  if(type === "All"){
    displayResources(currentResources);
    return;
  }
  const filtered =
    currentResources.filter(r => r.type === type);

  displayResources(filtered);
}