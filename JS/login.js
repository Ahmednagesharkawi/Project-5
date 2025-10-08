let email = document.getElementById("email")
let pwd = document.getElementById("pwd")
let sign_in = document.getElementById("sign_in")
let getEmail = localStorage.getItem("Email")
let getPassword = localStorage.getItem("Password")


sign_in.addEventListener("click", function (e) {
    e.preventDefault
    if ((email.value && pwd.value) === "") {
        alert("please, You Must Complete Sign In ...")
    } else {
        if ((getEmail === email.value.trim()) && getPassword === pwd.value) {
            window.location = "index.html"
        } else {
            alert("Email Or Password is Wrong ...")
        }
    }
})




