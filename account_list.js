const valid = document.getElementById("valid");
const invalid = document.getElementById("invalid");
let user = document.getElementById("user");

invalid.style.display = "none"

user.innerHTML = localStorage.getItem("name");

if(localStorage.getItem("name") == null) {
    valid.style.display = "none"
    invalid.style.display = "block"
}

function logout() {
    location.href = "auth/login.html";
    localStorage.clear();
}

const account = ["admin20", "bebas", "user123",]

let text = ""
for(let i = 0; i < account.length; i++) {
    text += account[i] + "<br>"
}

document.getElementById("demo").innerHTML = text