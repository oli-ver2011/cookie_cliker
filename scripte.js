let conteur = 0

let conteurHTML = document.getElementById("cooki")
let img = document.getElementById("img")

conteurHTML.textContent = "Cookie: " + conteur

function Conteur(){
    conteur++

    if (conteur < 2){
        conteurHTML.textContent = "Cookie:  " + conteur
    }else {
        conteurHTML.textContent = "Cookies: " + conteur
    }
}

img.addEventListener("click", Conteur)

