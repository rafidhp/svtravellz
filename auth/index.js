let user = document.getElementById("user");
let fromIndex = document.getElementById("fromIndex");
let toIndex = document.getElementById("toIndex");
let dateIndex = document.getElementById("dateIndex");
let seatIndex = document.getElementById("seatIndex");

const from = document.getElementById("from");
const to = document.getElementById("to");
const date = document.getElementById("date");
const seat = document.getElementById("seat");


user.innerHTML = localStorage.getItem("name");
invalid.style.display = "none";

if(localStorage.getItem("name") == null) {
    valid.style.display = "none";
    invalid.style.display = "block";
}

dateIndex.min = new Date().toISOString().split("T")[0];

function cekHargaIndex() {

  if(fromIndex.value == 0) {
    fromIndex.value = ""
  }

  if(toIndex.value == 0) {
    toIndex.value = ""
  }

  if(fromIndex.value != "") {
    event.preventDefault()
    formCekHargaIndex.classList.add('was-validated');
    if(toIndex.value != "") {
      event.preventDefault()
      formCekHargaIndex.classList.add('was-validated');
      if(dateIndex.value && seatIndex.value != null) {
        if(fromIndex.value != toIndex.value) {
          if(seatIndex.value > 0 && seatIndex.value <= 30) {
            location.href = "../book.html"
            event.preventDefault()
            localStorage.setItem("fromIndex", fromIndex.value)
            localStorage.setItem("toIndex", toIndex.value)
            localStorage.setItem("dateIndex", dateIndex.value)
            localStorage.setItem("seatIndex", seatIndex.value)
          }
        }
      }
    }
  }

  event.preventDefault();
  formCekHargaIndex.classList.add('was-validated');
}

function logout() {
  location.href = "login.html";
  localStorage.clear();
}

function reveal() {
    var reveals = document.querySelectorAll(".reveal");
    for (var i = 0; i < reveals.length; i++) {
      var windowHeight = window.innerHeight;
      var elementTop = reveals[i].getBoundingClientRect().top;
      var elementVisible = 150;
      if (elementTop < windowHeight - elementVisible) {
        reveals[i].classList.add("active");
    } else {
        reveals[i].classList.remove("active");
        }
    }
}

window.addEventListener("scroll", reveal);