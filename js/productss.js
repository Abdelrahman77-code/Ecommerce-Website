/* لانVisual Studio Code المنتجات مش هتظهر غير لما تفتخ الموقع من 
 fetch Api تحاول جلب ملف محلي باستخدام
 في متصفح الويب. يعتبر المتصفح أن هذا الطلب غير آمن، */
/* jsonعلشان اجيب المنجاتمن ملف fetch هعمل  */
fetch('products.json') /*Apiلو كانت البيانات موجده فى ملفApiاو ممكن حط رابط ملف  jsonهنا حطيت رابط ملف ال*/
/*jsonالى جوا ملف الDataمعناها هات ال*/
.then(Response=>Response.json())
.then( data=>{
    /*  علشان يسيب حال الزرار على ما هو عليهisincart ضفنا الجمله دى وجمله 
    لما اعمل ريفريش*/
    let cart =JSON.parse(localStorage.getItem(`cart`))||[];
    /* الى هخزن فيه المنتجاتdivاستدعيت ال
    الىعليها خصم*/
 const products =document.getElementById("products");
  /* الى هخزن فيه المنتجاتdivاستدعيت ال
  الكترونيه*/
 const products_Electronics =document.getElementById("products_Electronics");
  /* الى هخزن فيه المنتجاتdivاستدعيته
  appliances*/

 const products_appliances =document.getElementById("products_appliances");
 /* الى هخزن فيه المنتجاتdivاستدعيته
 mobiles*/
 const products_mobiles =document.getElementById("products_mobiles");
/*products.jsonالى موجزه فى ملف dataعلشان اعدى على كل forEach عملت */
 data.forEach(product => {
    /*كدا اناضيفت المنتجات عليها خصم*/
    if(product.old_price){
        const isincart =cart.some(cartItem => cartItem.id===product.id);
     /*علشان تقرب الى اقرب رقمMath.floor عملت دى علشان احسب نسبه خصم المويه واستخجدمت*/
    const prcent=Math.floor((product.old_price-product.price)/product.old_price * 100);
        products.innerHTML += `
         <div class="car col-12 col-md-4 col-lg-2">
     <h3 class="bg-warning">${prcent}%</h3>
     <img src="${product.img}" alt="">
     <i class=" text-warning fa-solid fa-star"></i>
     <i class="text-warning fa-solid fa-star"></i>
     <i class=" text-warning fa-solid fa-star"></i>
     <i class=" text-warning fa-solid fa-star"></i>
     <i class="text-warning fa-solid fa-star"></i>
     <p><a>${product.name}</a></p>
     <div class="price">
      <p class="text-warning">$${product.price}</p>
      <p class="old-price"><del>$${product.old_price}</del></p>
    </div>
     <div class="bb">
      <button class="btn btn-warning btns ${isincart ? `actives` : ``}" data-id=${product.id}>${isincart ? `item in cart` : `add to cart`}</button>
      <button class="ii text-dark" data-id=${product.id} ><i class="fa-solid fa-heart"></i></button>
     </div>
    </div>
</div>
        `  
    }
    
 });
   /*كدا اناضيفت المنتجات عليهام
   الكترونيه*/
 data.forEach(product => {
    if(product.catetory=="electronics"){
        const isincart =cart.some(cartItem => cartItem.id===product.id);
        /*عملت جمله دى علشان يضيف السعر القديم للمنتج الى فيه سعر قديم بس*/
        const old_price_pp=product.old_price ? `<p class="old-price"><del>$ ${product.old_price}</del></p>` : "" ;
        /*عملت جمله دى علشان يضيف النسبه المزيه للمنتج الى فيه سعر قديم بس*/
        const prcent_ee=product.old_price ? `<h3 class="bg-warning">% ${ Math.floor((product.old_price-product.price)/product.old_price * 100)}</h3>` : "" ;
       
        products_Electronics.innerHTML += `
            <div class="car col-12 col-md-4 col-lg-2">
            ${prcent_ee}
        <img src="${product.img}" alt="" >
        <i class=" text-warning fa-solid fa-star"></i>
        <i class="text-warning fa-solid fa-star"></i>
        <i class=" text-warning fa-solid fa-star"></i>
        <i class=" text-warning fa-solid fa-star"></i>
        <i class="text-warning fa-solid fa-star"></i>
        <p><a>${product.name}</a></p>
        <div class="price">
         <p class="text-warning">$${product.price}</p>
          ${old_price_pp}
       </div>
        <div class="bb">
         <button class="btn btn-warning btns ${isincart ? `actives` : ``}" data-id=${product.id}>${isincart ? `item in cart` : `add to cart`}</button>
         <button class="ii text-dark" data-id=${product.id}><i class="fa-solid fa-heart"></i></button>
        </div>
       </div>
    </div>
           `  
       }

});
data.forEach(product => {
    if(product.catetory=="appliances"){
        const isincart =cart.some(cartItem => cartItem.id===product.id);
        /*عملت جمله دى علشان يضيف السعر القديم للمنتج الى فيه سعر قديم بس*/
        const old_price_pp=product.old_price ? `<p class="old-price"><del>$ ${product.old_price}</del></p>` : "" ;
        /*عملت جمله دى علشان يضيف النسبه المزيه للمنتج الى فيه سعر قديم بس*/
        const prcent_ee=product.old_price ? `<h3 class="bg-warning">% ${ Math.floor((product.old_price-product.price)/product.old_price * 100)}</h3>` : "" ;
       
        products_appliances.innerHTML += `
            <div class="car col-12 col-md-4 col-lg-2">
        ${prcent_ee}
        <img src="${product.img}" alt="">
        <i class=" text-warning fa-solid fa-star"></i>
        <i class="text-warning fa-solid fa-star"></i>
        <i class=" text-warning fa-solid fa-star"></i>
        <i class=" text-warning fa-solid fa-star"></i>
        <i class="text-warning fa-solid fa-star"></i>
        <p><a>${product.name}</a></p>
        <div class="price">
         <p class="text-warning">$${product.price}</p>
          ${old_price_pp}
       </div>
        <div class="bb">
         <button class="btn btn-warning btns ${isincart ? `actives` : ``}" data-id=${product.id}>${isincart ? `item in cart` : `add to cart`}</button>
         <button class="ii text-dark" data-id=${product.id}><i class="fa-solid fa-heart"></i></button>
        </div>
       </div>
    </div>
           `  
       }

});
data.forEach(product => {
    if(product.catetory=="mobiles"){
        const isincart =cart.some(cartItem => cartItem.id===product.id);
        /*عملت جمله دى علشان يضيف السعر القديم للمنتج الى فيه سعر قديم بس*/
        const old_price_pp=product.old_price ? `<p class="old-price"><del>$ ${product.old_price}</del></p>` : "" ;
        /*عملت جمله دى علشان يضيف النسبه المزيه للمنتج الى فيه سعر قديم بس*/
        const prcent_ee=product.old_price ? `<h3 class="bg-warning">% ${ Math.floor((product.old_price-product.price)/product.old_price * 100)}</h3>` : "" ;
       
        products_mobiles.innerHTML += `
            <div class="car col-12 col-md-4 col-lg-2">
        ${prcent_ee}
        <img src="${product.img}" alt="">
        <i class=" text-warning fa-solid fa-star"></i>
        <i class="text-warning fa-solid fa-star"></i>
        <i class=" text-warning fa-solid fa-star"></i>
        <i class=" text-warning fa-solid fa-star"></i>
        <i class="text-warning fa-solid fa-star"></i>
        <p><a>${product.name}</a></p>
        <div class="price">
         <p class="text-warning">$${product.price}</p>
          ${old_price_pp}
       </div>
        <div class="bb">
          <button class="btn btn-warning btns ${isincart ? `actives` : ``}" data-id=${product.id}>${isincart ? `item in cart` : `add to cart`}</button>
         <button class="ii text-dark" data-id=${product.id}><i class="fa-solid fa-heart"></i></button>
        </div>
       </div>
    </div>
           `  
       }

});
})

