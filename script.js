function changeTitle() {
            let type = document.getElementById("userType").value;
            document.getElementById("title").textContent =
                type === "client" ? "Login as Client" : "Login as Developer";
        }
        // تغيير العنوان حسب نوع المستخدم
function changeTitle() {
    let type = document.getElementById("userType").value;
    document.getElementById("title").textContent =
        type === "client" ? "Login as Client" : "Login as Developer";
}

// زر تسجيل الدخول
document.addEventListener("DOMContentLoaded", () => {
    document.querySelector("button").addEventListener("click", function () {

        let type = document.getElementById("userType").value;
        let username = document.querySelectorAll("input")[0].value;
        let password = document.querySelectorAll("input")[1].value;

        // Developer
        if (type === "developer") {
            if (username === "dev" && password === "123") {
                alert("Welcome Developer!");
                window.location.href = "developer.html";
            } else {
                alert("Wrong developer username or password!");
            }
        }

        // Client
        if (type === "client") {
            if (username === "cli" && password === "456") {
                alert("Welcome Client!");
                window.location.href = "client.html";
            } else {
                alert("Wrong client username or password!");
            }
        }
    });
});
document.getElementById("addProjectBtn").addEventListener("click", function () {
    let name = prompt("Project name:");
    let status = prompt("Status (Pending / In Progress / Completed):");
    let progress = prompt("Progress (0-100):");

    if(name && status && progress){
        const row = `
        <tr>
            <td>${name}</td>
            <td>${status}</td>
            <td><div class="progress-bar"><span style="width:${progress}%"></span></div> ${progress}%</td>
            <td>
                <button class="edit-btn">✎</button>
                <button class="delete-btn">✕</button>
            </td>
        </tr>
        `;
        document.getElementById("projectList").innerHTML += row;
    }
});
document.getElementById("addProjectBtn").addEventListener("click",function(){
    window.location.href="AddP.html";
});