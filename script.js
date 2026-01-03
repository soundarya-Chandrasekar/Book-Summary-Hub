// select popup box, popup-overlay,button
var btn = document.getElementById("add-popup-button")
var overlay = document.querySelector(".popup-overlay")
var box = document.querySelector(".popup-box")


// function show() {
//     // when click show then the background(overlay) and text (popupbox) will display 
//     overlay.style.display = "block"
//     box.style.display = "block"
// }


// works only when script is added before end of body tag -- mu doubt
btn.addEventListener("click", function () {
    overlay.style.display = "block"
    box.style.display = "block"

})

// select cancel button --- default closing popup is prevented
var cancelbtn = document.getElementById("cancel-popup")
cancelbtn.addEventListener("click", function (event) {
    event.preventDefault()
    overlay.style.display = "none"
    box.style.display = "none"
})

// select container, add-book, book-title-input,book-author-input,book-desc-input
var cont = document.querySelector(".container")
var book = document.getElementById("add-book")
var title = document.getElementById("book-title-input")
var author = document.getElementById("book-author-input")
var description = document.getElementById("book-desc-input")

book.addEventListener("click", function (event) {
    event.preventDefault()
    var newdiv = document.createElement("div")
    newdiv.setAttribute("class", "book-container")
    newdiv.innerHTML = `<h2>${title.value}</h2>
        <h5>${author.value}</h5>
            <p>${description.value}</p>
            <button onclick="deletebook(event)">Delete</button>`
    cont.append(newdiv)
    overlay.style.display = "none"
    box.style.display = "none"

})

function deletebook() {
    event.target.parentElement.remove()
}





