let cardFooter = document.getElementById("cardFooter");
let name = document.getElementById("name");
let email = document.getElementById("email");
let phoneNumber = document.getElementById("phoneNumber");
let fromCity = document.getElementById("fromCity");
let toCity = document.getElementById("toCity");
let seat = document.getElementById("seat");
let date = document.getElementById("date");
let paymentMethod = document.getElementById("paymentMethod");
let cardUsername = document.getElementById("cardUsername");
let cardNumber = document.getElementById("cardNumber");
let totalPrice = document.getElementById("totalPrice");

let today = new Date();
let dd = String(today.getDate()).padStart(2, '0');
let mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
let yyyy = today.getFullYear();

today = mm + '/' + dd + '/' + yyyy;

function okButton() {
    localStorage.removeItem("total")
    localStorage.removeItem("fromIndex")
    localStorage.removeItem("toIndex")
    localStorage.removeItem("dateIndex")
    localStorage.removeItem("seatIndex")
    localStorage.removeItem("fullName")
    localStorage.removeItem("phoneNumber")
    localStorage.removeItem("detailEmail")
    localStorage.removeItem("cardUsername")
    localStorage.removeItem("cardNumber")
    localStorage.removeItem("paymentMethod")

    location.href = "auth/index.html"
}

function orderAgain() {
    localStorage.removeItem("total")
    localStorage.removeItem("fromIndex")
    localStorage.removeItem("toIndex")
    localStorage.removeItem("dateIndex")
    localStorage.removeItem("seatIndex")
    localStorage.removeItem("fullName")
    localStorage.removeItem("phoneNumber")
    localStorage.removeItem("detailEmail")
    localStorage.removeItem("cardUsername")
    localStorage.removeItem("cardNumber")
    localStorage.removeItem("paymentMethod")

    location.href = "book.html"
}

cardFooter.innerHTML = today
name.innerHTML = localStorage.getItem("fullName");
accountName.innerHTML = localStorage.getItem("name");
email.innerHTML = localStorage.getItem("detailEmail");
phoneNumber.innerHTML = localStorage.getItem("phoneNumber");
fromCity.innerHTML = localStorage.getItem("fromIndex");
toCity.innerHTML = localStorage.getItem("toIndex");
seat.innerHTML = localStorage.getItem("seatIndex");
date.innerHTML = localStorage.getItem("dateIndex");
paymentMethod.innerHTML = localStorage.getItem("paymentMethod");
cardUsername.innerHTML = localStorage.getItem("cardUsername");
cardNumber.innerHTML = localStorage.getItem("cardNumber");
totalPrice.innerHTML = localStorage.getItem("total");