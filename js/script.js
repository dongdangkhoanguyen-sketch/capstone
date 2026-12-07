var button = document.querySelector(".menu-btn")
var menu = document.querySelector("nav ul");
button.addEventListener("click",function(){
    menu.classList.toggle("open")
})