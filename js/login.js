let userName = document.querySelector("#userName");
let password  = document.querySelector("#password");
let getuserName = localStorage.getItem("userName");
let getpassword = localStorage.getItem("password");
let Sign_In  = document.querySelector("#Sign_In");
Sign_In.addEventListener("click",function(r){

    r.preventDefault();
    
    if (userName.value === "" || password.value === "" ) {
       alert ("please fill data");
    
    }else{
      if(getuserName&&getuserName.trim()===userName.value.trim() && getpassword && getpassword.trim()===password.value.trim()){
        setTimeout(()=>{
            window.location="index.html";
    
        },1500)
      }
      else{
          alert("userName or password is incoorect ")  
      }
    }
    
    })