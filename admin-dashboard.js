window.onload = function(){
    const isAdmin = localStorage.getItem("admin");
    if(!isAdmin){
        alert("Admin login required");
        window.location.href = "admin-login.html";
        return;
    }

    loadTable();
    document.getElementById("searchInput") .addEventListener("input", loadTable);
    document.getElementById("courseFilter") .addEventListener("change", loadTable);
};
function loadTable(){

    const tbody = document.querySelector("#usersTable tbody");
    tbody.innerHTML = "";
    const users = JSON.parse(localStorage.getItem("allUsers")) || [];
    document.getElementById("userCount").innerText = users.length;
    const searchText = document.getElementById("searchInput").value.toLowerCase();
    const selectedCourse = document.getElementById("courseFilter").value;

    if(users.length === 0){
        tbody.innerHTML =
          `<tr><td colspan="7">No users found</td></tr>`;
        return;
    }
    users.forEach((user,index)=>{
        const name = user.name || "";
        const course = user.course || "-";

        if(!name.toLowerCase().includes(searchText)) return;
        if(selectedCourse !== "all" && course !== selectedCourse) return;
        let completedCount = 0;
        if(course !== "-"){
            const storageKey = user.email + "_" + course + "_completedTasks";
            const tasks = JSON.parse(localStorage.getItem(storageKey)) || [];
            completedCount = tasks.length;
        }

        const totalTasks = 10;
        const percent = Math.round((completedCount / totalTasks) * 100);
        let badgeCount = 0;
        if(completedCount >= 1) badgeCount++;
        if(completedCount >= 2) badgeCount++;
        if(completedCount >= 3) badgeCount++;
        if(completedCount >= 5) badgeCount++;
        if(completedCount >= 10) badgeCount++;

        const row = `
        <tr>
            <td>${name}</td>
            <td>${user.email}</td>
            <td>${course}</td>
            <td>${completedCount}</td>
            <td>${badgeCount}</td>
            <td>${percent}%</td>
            <td>
                <button class="delete-btn"
                    onclick="deleteUser(${index})">
                    Delete
                </button>
            </td>
        </tr>
        `;
        tbody.innerHTML += row;
    });
}
function deleteUser(index){

    if(!confirm("Delete this user?")) return;
    let users = JSON.parse(localStorage.getItem("allUsers")) || [];
    users.splice(index,1);
    localStorage.setItem("allUsers", JSON.stringify(users));
    alert("User deleted successfully");
    loadTable();
}