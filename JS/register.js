let Username = document.getElementById("Username")
let Username2 = document.getElementById("Username2")
let email = document.getElementById("email")
let pwd = document.getElementById("pwd")
let btn1 = document.getElementById("btn1")


btn1.addEventListener("click", function (e) {
    e.preventDefault
    if ((Username.value || email.value || pwd.value) === "") {
        alert("You Must Complete Data ...")
    } else {
        alert("Accout Created Successfuly ✔")
        localStorage.setItem("User", Username.value)
        localStorage.setItem("Fname", Username.value)
        localStorage.setItem("Lname", Username2.value)
        localStorage.setItem("Email", email.value)
        localStorage.setItem("Password", pwd.value)
        setTimeout(() => { window.location = "login.html" }, 1500)
    }
})




