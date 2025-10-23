let link =document.querySelector("#link")
let links =document.querySelector("#links")
let usernamee =document.querySelector("#usernamee");
if(localStorage.getItem("userName")){
  links.remove();
  link.remove();
  usernamee.innerHTML=localStorage.getItem("userName")
}
let Logouto = document.querySelector("#Logouto");
Logouto.addEventListener("click", function() {
    localStorage.clear();
 
  });