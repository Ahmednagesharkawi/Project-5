let getUserName = localStorage.getItem("User")
let links = document.getElementById("links")
let userName = document.getElementById("userName")
let btns = document.querySelectorAll(".user_Info li")

if (getUserName) {
    links.remove()
    userName.innerHTML += getUserName
    for (let x = 0; x < btns.length; x++) {
        btns[x].style.display = "block"
    }
}




















