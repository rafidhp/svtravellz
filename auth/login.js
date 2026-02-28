let username = document.getElementById("username");
let password = document.getElementById("password");
let formLogin = document.getElementById("form-login");
let invalidAccount = document.getElementById("invalidAccount");

login = () => {
    if(username.value == "admin20" && password.value == "20admin") {
        location.href = "../account_list.html";
        invalidAccount.style.display = "none"
        let name = localStorage.setItem("name", username.value)
    } else if(username.value == "bebas" && password.value == "bebas") {
        location.href = "index.html";
        invalidAccount.style.display = "none"
        let name = localStorage.setItem("name", username.value)
    } else if(username.value == "user123" && password.value == "asdf1234") {
        location.href = "index.html";
        invalidAccount.style.display = "none"
        let name = localStorage.setItem("name", username.value)
    } else {
        invalidAccount.style.display = "block"
    }

    event.preventDefault();
    formLogin.classList.add('was-validated')
}
