const detail = document.getElementById("customer-detail");
const formCekHarga = document.getElementById("formCekHarga");
const from = document.getElementById("from");
const to = document.getElementById("to");
const valid = document.getElementById("valid");
const invalid = document.getElementById("invalid");
const date = document.getElementById("date");
const seat = document.getElementById("seat");
const total = document.getElementById("total");
const ticket = document.getElementById("ticket");
const formDetail = document.getElementById("formDetail");
const bookingButton = document.getElementById("bookingButton");
const discount = document.getElementById("discount");
const price = document.getElementById("price");
const pPrice = document.getElementById("p-price");
let user = document.getElementById("user");
let detailFrom = document.getElementById("detail-from");
let detailTo = document.getElementById("detail-to");
let detailSeat = document.getElementById("detail-seat");
let detailDate = document.getElementById("detail-date");
let totalSeat = document.getElementById("totalSeat");
let fullName = document.getElementById("fullName");
let phoneNumber = document.getElementById("phoneNumber");
let detailEmail = document.getElementById("detailEmail");
let cardUsername = document.getElementById("cardUsername");
let cardNumber = document.getElementById("cardNumber");
let discountValue = document.getElementById("discountValue");

discount.style.display = "none";
discountValue.style.display = "none";
pPrice.style.display = "none";
price.style.display = "none";
user.innerHTML = localStorage.getItem("name");
detail.style.display = "none";
invalid.style.display = "none";

if(localStorage.getItem("name") == null) {
    valid.style.display = "none";
    invalid.style.display = "block";
}

date.min = new Date().toISOString().split("T")[0];

function cekHarga() {

    if(from.value == 0) {
        from.value = ""
    }

    if(to.value == 0) {
        to.value = ""
    }

    if(from.value != '') {
        event.preventDefault()
        formCekHarga.classList.add('was-validated')
        if(to.value != '') {
            event.preventDefault()
            formCekHarga.classList.add('was-validated');
            if(date.value && seat.value != null) {
                if(from.value != to.value) {
                    if(seat.value > 0 && seat.value <= 30) {
                        detail.style.display = "block"
    
                        localStorage.setItem("fromIndex", from.value)
                        localStorage.setItem("toIndex", to.value)
                        localStorage.setItem("dateIndex", date.value)
                        localStorage.setItem("seatIndex", seat.value)
                        location.reload()
    
                        from.disabled = true
                        to.disabled = true
                        date.disabled = true
                        seat.disabled = true
                    }
                }
            }
        }
    }

    event.preventDefault();
    formCekHarga.classList.add('was-validated');
}

function cancel() {
    localStorage.removeItem("fromIndex")
    localStorage.removeItem("toIndex")
    localStorage.removeItem("dateIndex")
    localStorage.removeItem("seatIndex")
    localStorage.removeItem("total")

    location.reload()
}

if(localStorage.getItem("fromIndex")) {
    from.value = localStorage.getItem("fromIndex")
    to.value = localStorage.getItem("toIndex")
    date.value = localStorage.getItem("dateIndex")
    seat.value = localStorage.getItem("seatIndex")

    var button = document.getElementById("clickButton");
    var intervalId = setInterval(function(){ 
        button.click();
    }, 1000);

    button.onclick = function() {
        if (date.value != null) {
            if (seat.value != null) {
                clearInterval(intervalId);
                detail.style.display = "block"
                localStorage.removeItem("fromIndex")
                localStorage.removeItem("toIndex")
                localStorage.removeItem("dateIndex")
                localStorage.removeItem("seatIndex")
                localStorage.setItem("fromIndex", from.value)
                localStorage.setItem("toIndex", to.value)
                localStorage.setItem("dateIndex", date.value)
                localStorage.setItem("seatIndex", seat.value)
                event.preventDefault();
        
                from.disabled = true
                to.disabled = true
                date.disabled = true
                seat.disabled = true
            }
        }
    }
}

let fixSeat = localStorage.getItem("seatIndex")

detailFrom.innerHTML = localStorage.getItem("fromIndex")
detailTo.innerHTML = localStorage.getItem("toIndex")
detailSeat.innerHTML = (fixSeat + "  Seat")
detailDate.innerHTML = localStorage.getItem("dateIndex")

totalSeat.innerHTML = fixSeat

let kursi = parseInt(seat.value)

// From == Bandung

if(from.value == "Bandung" && to.value == "Bekasi" || from.value == "Bekasi" && to.value == "Bandung") {
    let harga = 70
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Bandung" && to.value == "Bogor" || from.value == "Bogor" && to.value == "Bandung") {
    let harga = 90
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Bandung" && to.value == "Cirebon" || from.value == "Cirebon" && to.value == "Bandung") {
    let harga = 110
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Bandung" && to.value == "Jakarta") {
    let harga = 109
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Bandung" && to.value == "Karawang" || from.value == "Karawang" && to.value == "Bandung") {
    let harga = 55
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Bandung" && to.value == "Malang" || from.value == "Malang" && to.value == "Bandung") {
    let harga = 280
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Bandung" && to.value == "Semarang" || from.value == "Semarang" && to.value == "Bandung") {
    let harga = 152
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Bandung" && to.value == "Surabaya" || from.value == "Surabaya" && to.value == "Bandung") {
    let harga = 250
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Bandung" && to.value == "Yogyakarta" || from.value == "Yogyakarta" && to.value == "Bandung") {
    let harga = 175
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
}

// From == Bekasi 

else if(from.value == "Bekasi" && to.value == "Bogor" || from.value == "Bogor" && to.value == "Bekasi") {
    let harga = 80
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Bekasi" && to.value == "Cirebon" || from.value == "Cirebon" && to.value == "Bekasi") {
    let harga = 110
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Bekasi" && to.value == "Jakarta" || from.value == "Jakarta" && to.value == "Bekasi") {
    let harga = 100
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Bekasi" && to.value == "Karawang" || from.value == "Karawang" && to.value == "Bekasi") {
    let harga = 67.5
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + "00"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Bekasi" && to.value == "Malang" || from.value == "Malang" && to.value == "Bekasi") {
    let harga = 345
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Bekasi" && to.value == "Semarang" || from.value == "Semarang" && to.value == "Bekasi") {
    let harga = 135
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Bekasi" && to.value == "Surabaya" || from.value == "Surabaya" && to.value == "Bekasi") {
    let harga = 325
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Bekasi" && to.value == "Yogyakarta" || from.value == "Yogyakarta" && to.value == "Bekasi") {
    let harga = 205
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
}

// From == Bogor

else if(from.value == "Bogor" && to.value == "Cirebon" || from.value == "Cirebon" && to.value == "Bogor") {
    let harga = 200
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Bogor" && to.value == "Jakarta" || from.value == "Jakarta" && to.value == "Bogor") {
    let harga = 35
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Bogor" && to.value == "Karawang") {
    let harga = 60
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Bogor" && to.value == "Malang" || from.value == "Malang" && to.value == "Bogor") {
    let harga = 330
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Bogor" && to.value == "Semarang" || from.value == "Semarang" && to.value == "Bogor") {
    let harga = 290
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Bogor" && to.value == "Surabaya" || from.value == "Surabaya" && to.value == "Bogor") {
    let harga = 320
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Bogor" && to.value == "Yogyakarta" || from.value == "Yogyakarta" && to.value == "Bogor") {
    let harga = 185
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
}

// From == Cirebon

else if(from.value == "Cirebon" && to.value == "Jakarta" || from.value == "Jakarta" && to.value == "Cirebon") {
    let harga = 120
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Cirebon" && to.value == "Karawang" || from.value == "Karawang" && to.value == "Cirebon") {
    let harga = 110
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Cirebon" && to.value == "Malang" || from.value == "Malang" && to.value == "Cirebon") {
    let harga = 240
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Cirebon" && to.value == "Semarang" || from.value == "Semarang" && to.value == "Cirebon") {
    let harga = 99
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Cirebon" && to.value == "Surabaya" || from.value == "Surabaya" && to.value == "Cirebon") {
    let harga = 270
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Cirebon" && to.value == "Yogyakarta" || from.value == "Yogyakarta" && to.value == "Cirebon") {
    let harga = 170
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
}

// From == Jakarta

else if(from.value == "Jakarta" && to.value == "Karawang") {
    let harga = 120
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Jakarta" && to.value == "Malang" || from.value == "Malang" && to.value == "Jakarta") {
    let harga = 345
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Jakarta" && to.value == "Semarang" || from.value == "Semarang" && to.value == "Jakarta") {
    let harga = 195
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Jakarta" && to.value == "Surabaya" || from.value == "Surabaya" && to.value == "Jakarta") {
    let harga = 255
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Jakarta" && to.value == "Yogyakarta" || from.value == "Yogyakarta" && to.value == "Jakarta") {
    let harga = 185
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
}

// From == Karawang

else if(from.value == "Karawang" && to.value == "Malang" || from.value == "Malang" && to.value == "Karawang") {
    let harga = 280
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Karawang" && to.value == "Semarang" || from.value == "Semarang" && to.value == "Karawang") {
    let harga = 200
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Karawang" && to.value == "Surabaya" || from.value == "Surabaya" && to.value == "Karawang") {
    let harga = 203
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Karawang" && to.value == "Yogyakarta" || from.value == "Yogyakarta" && to.value == "Karawang") {
    let harga = 175
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
}

// From == Malang

else if(from.value == "Malang" && to.value == "Semarang" || from.value == "Semarang" && to.value == "Malang") {
    let harga = 190
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Malang" && to.value == "Surabaya" || from.value == "Surabaya" && to.value == "Malang") {
    let harga = 90
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Malang" && to.value == "Yogyakarta" || from.value == "Yogyakarta" && to.value == "Malang") {
    let harga = 135
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} 

// From == Semarang

else if(from.value == "Semarang" && to.value == "Surabaya" || from.value == "Surabaya" && to.value == "Semarang") {
    let harga = 250
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Semarang" && to.value == "Yogyakarta" || from.value == "Yogyakarta" && to.value == "Semarang") {
    let harga = 79.5
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + "00"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} 

// From == Surabaya

else if(from.value == "Surabaya" && to.value == "Yogyakarta" || from.value == "Surabaya" && to.value == "Surabaya") {
    let harga = 145
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
} 

// DISCOUNT

else if(from.value == "Jakarta" && to.value == "Bandung") {
    discount.style.display = "block"
    discountValue.style.display = "block"
    pPrice.style.display = "block"
    price.style.display = "block"
    let harga = 109
    let beforeDiscount = harga * kursi
    let diskon = beforeDiscount * 0.2
    let hargaAkhir = beforeDiscount - diskon
    let totalBelanja = Math.round((hargaAkhir) * 1000)
    let totalHarga = "Rp. " + String(totalBelanja)
    discountValue.innerHTML = "Rp. " + diskon * 1000
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    price.innerHTML = "Rp. " + String(beforeDiscount * 1000)
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Karawang" && to.value == "Jakarta") {
    discount.style.display = "block"
    discountValue.style.display = "block"
    pPrice.style.display = "block"
    price.style.display = "block"
    let harga = 120
    let beforeDiscount = harga * kursi
    let diskon = beforeDiscount * 0.5
    let hargaAkhir = beforeDiscount - diskon
    let totalBelanja = Math.round((hargaAkhir) * 1000)
    let totalHarga = "Rp. " + String(totalBelanja)
    discountValue.innerHTML = "Rp. " + diskon * 1000
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    price.innerHTML = "Rp. " + String(beforeDiscount * 1000)
    localStorage.setItem("total", totalHarga)
} else if(from.value == "Karawang" && to.value == "Bogor") {
    let harga = 30
    let totalBelanja = (harga * kursi) * 1000
    let totalHarga = "Rp. " + String(totalBelanja)
    ticket.innerHTML = "Rp. " + harga + ".000"
    total.innerHTML = totalHarga
    localStorage.setItem("total", totalHarga)
}

function isiDetail() {
    event.preventDefault();
    formDetail.classList.add("was-validated");
}

function booking() {
    formDetail.classList.add("was-validated");
    event.preventDefault();

    if(fullName.value != "") {
        if(phoneNumber.value!= "") {
            if(cardUsername.value != "") {
                if(cardNumber.value != "") {
                    if(detailEmail.value != "") {
                        let paymentMethod = document.querySelector('input[name="method"]:checked').value
        
                        localStorage.setItem("fullName", fullName.value)
                        localStorage.setItem("phoneNumber", phoneNumber.value)
                        localStorage.setItem("detailEmail", detailEmail.value)
                        localStorage.setItem("cardUsername", cardUsername.value)
                        localStorage.setItem("cardNumber", cardNumber.value)
                        localStorage.setItem("paymentMethod", paymentMethod)
        
                        location.href = "summary.html";
                    }
                }
            }
        }
    } 

}

function logout() {
    location.href = "auth/login.html";
    localStorage.clear();
}