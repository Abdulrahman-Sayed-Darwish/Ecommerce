const bar = document.querySelector("#bar")
const nav = document.querySelector("#navbar")
const close_menu = document.querySelector("#close_menu")

if (bar){
    bar.addEventListener("click" , function(){
  nav.classList.add("active")
})
}

close_menu.addEventListener("click" ,(e) => {
    e.preventDefault()
 nav.classList.remove("active")
})