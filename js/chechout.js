//ف20
/*الى احنا عملناه sheetدا لينك بتاع   */
const scriptUrl =URL("https://script.google.com/macros/s/AKfycbwEtRFa7uCM0zMvJYaPecPD66pfjmx_XrmPbyEL8be51IYMoyL6Cj2BrUmu5VOkhvbk-Q/exec")

/*formكدا استدعينا ال */

let  form =document.getElementById("form_contact");
form.addEventListener("submit" ,(e) => {
    e.preventDefault();
     fetch(scriptUrl ,{
      method:"post",
      body: new FormData(form),
    }) .catch((error)=>console.error("error!"),error.message)
  

})