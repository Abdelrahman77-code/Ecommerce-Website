
var cart =document.querySelector(".cart");

function open_close_cart () {
    /*function open_close_cart بتشيلهولومش موجود بتحطه كل دا بيحصل لملاشغل الactiveالاسمهclassعليه cartلوtoggle*/ 
    /*cartللمكان الى لما هضغط غليه يفتحويقفل الonclick="open_close_cart ()" بلحدث كلاتىfunctionلاوماضيف ال*/
    cart.classList.toggle("active");
}
/*اضافه المنتجات  */
/*,13,14,ف12*/
fetch('products.json')
.then(Response=>Response.json())
.then( data=>{
    /* استدعينا كل الزرائرالى هنضيف بها منتج*/
 const addtocartButtons =document.querySelectorAll(".btns");
 addtocartButtons.forEach(Button=>{
    /* دى اسماء ممكن تتغير عادى  Buttonوevent*/
    Button.addEventListener("click",(event)=>{
     /*بتاع كل منتجidانا كدا استدعيت ال */
        const productId=event.target.getAttribute(`data-id`);
        /*بتاعهidهستدعى المنتج عن طريق ال 
        (ممكن نسمى العنصر اى اسم تانى عادى)productوهتسمى كل عنصر جواءproducts.jsonالى فى ملف الdata هتلف على كل find هنا
       الانامستدعيه ولوصح هيرجعهidبتاعالعنصر بالid وبعدكزا هيكابق ال*/
        const selctedproduct =data.find(product=>product.id==productId);
        addtocart(selctedproduct);
        /* انادكدا استعيت كل زرائرالى لما تضغط عليها علشان اغير اسم الزرائر*/
        /*pointer-events: none;واديهcssولازم علشان اخلى الزرئر يضغط عليه مره واحده انى اروح */
        const allmatchingbuttons = document.querySelectorAll(`.btns[data-id="${productId}"]`);
        allmatchingbuttons.forEach(btn=>{
          btn.classList.add("actives");
          btn.innerHTML=` <button class="btn btn-outline-warning btns" > item in Cart </button>`
        })
    })
 })
})

function addtocart(product) {
    let cart =JSON.parse(localStorage.getItem(`cart`))||[];
    cart.push({... product , quantity : 1}) ;
    localStorage.setItem("cart",JSON.stringify(cart));
    Updatecarte();
}
function Updatecarte() {
    /*علشان اقدر اعرف الورار دا تبع انى عنصرdata-index="${index}انا بضيف الattrbuite */
    /*دى ديف الى هنكتب فيها منتجات  */
    const cartitemcontainer = document.getElementById("cart_items");
     let cart =JSON.parse(localStorage.getItem("cart"))||[];
     /*checkoutالى موجده فى صفحه الcart انا كدا استدعيت ال */
     const checkout_items =document.getElementById("checkout_items")
     if(checkout_items){
      checkout_items.innerHTML="";
     }
     var total_price=0;
     var total_item=0;
     cartitemcontainer.innerHTML="";
    cart.forEach((item,index)=>{
      /*عملنا الجله علشان يحسب السعر الكلى للعدد المنتجات  */
      let total_price_item =item.price*item.quantity;
      /* دا سعر كلى بتاع المنتجات كلها*/
      total_price+=total_price_item;
      /*دا العدد الكلى للمنتجات كلها */
      total_item+=item.quantity;
      cartitemcontainer.innerHTML+=`
        <div class="item_cart">
        <img src="${item.img}" alt="">
        <div class="content">
          <h4>${item.name}</h4>
          <p class="price_cart">$${total_price_item}</p>
          <div class="quantity_control">
            <button class="decrease_quantity "data-index="${index}">-</button>
            <span class="quantity">${item.quantity}</span>
            <button class="increase_quantity"data-index="${index}">+</button>
          </div>
        </div>
        <button class="delete-item" data-index="${index}"><i class="fa-solid fa-trash-can"></i></button>
      </div>
        `
        
        /*مفيهاش قيمه دا ممكن يسببلى مشكله فى الكودcheckout_itemsعلشان لو ifف19ليهبنكتب الكود داخل  */
        if(checkout_items){
          checkout_items.innerHTML+=`
          <div class="item_cart">
                        <img src="${item.img}" alt="">
                        <div class="content">
                          <h4>${item.name}</h4>
                          <p class="price_cart">$${total_price_item}</p>
                          <div class="quantity_control">
                            <button class="decrease_quantity "data-index="${index}">-</button>
                            <span class="quantity">${item.quantity}</span>
                            <button class="increase_quantity"data-index="${index}">+</button>
                          </div>
                        </div>
                        <button class="delete-item" data-index="${index}"><i class="fa-solid fa-trash-can"></i></button>
                      </div>`
        }
        

    })
    const countheader = document.querySelector(".badge");
    const count_item_cart = document.querySelector(".count_item_cart");
    const price_cart_total = document.querySelector(".price_cart_total");
    price_cart_total.innerHTML=`$ ${total_price}`;
    count_item_cart.innerHTML=total_item;
    countheader.innerHTML=total_item;
    
    if(checkout_items){
      const SupTotal_checkout =document.querySelector(".SupTotal_checkout");
      const Total_checkout =document.querySelector(".Total_checkout");
      SupTotal_checkout.innerHTML=`$ ${total_price}`;
      Total_checkout.innerHTML=`$ ${total_price + 20}`;
    }
    /*استدعينا الزرار الى بينقص وبيزود */
   const increaseButton = document.querySelectorAll(".increase_quantity");
   const decreaseButton = document.querySelectorAll(".decrease_quantity");
   increaseButton.forEach(Button=>{
    Button.addEventListener("click",(event)=>{
      const itemindex =event.target.getAttribute("data-index");

      increaseQuantity(itemindex);
    })
   })
   decreaseButton.forEach(Button=>{
    Button.addEventListener("click",(event)=>{
      const itemindex =event.target.getAttribute("data-index");
     
      decreaseQuantity(itemindex);
    })
   })


    const deleteButtons=document.querySelectorAll(".delete-item");
    deleteButtons.forEach(buttonss=>{
      buttonss.addEventListener(`click`,(event)=>{
        /*علشان اقدر احذفه عن طريق الترتيبproducts.jsonكدا انا جبت ترتيب العنصر فى ملف  */
        const itemindex = event.target.closest(`.delete-item`).getAttribute(`data-index`);
        removefromcart(itemindex);
      })
    })
}
/*الى بتزودfunctionال */
function increaseQuantity(index) {
  let cart =JSON.parse(localStorage.getItem(`cart`))||[];
  cart[index].quantity += 1 ;
  localStorage.setItem(`cart`,JSON.stringify(cart));
  /*دى علشان تعيد بناءالمنتجات من جديد بعد مانزودالعددfunctionاستدعينا ال */
  Updatecarte();

}
/*الى بتنقص دfunctionال */
function decreaseQuantity(index) {
  let cart =JSON.parse(localStorage.getItem(`cart`))||[];
  /*علشان ميعدش بسالبifعملنا ال */
  if (cart[index].quantity>1) {
    cart[index].quantity -= 1 ;
  }
  
  localStorage.setItem(`cart`,JSON.stringify(cart));
  /*دى علشان تعيد بناءالمنتجات من جديد بعد مانزودالعددfunctionاستدعينا ال */
  Updatecarte();

}
function removefromcart(index) {
  /*داالمكان الى مخزن فيه المنتدات */
  let cart =JSON.parse(localStorage.getItem("cart"))||[];
  /* بتاعه والواحد يعنى هتقطع عنصر واحد بسindexهتقطع العنصر عن طريق الsplice*/
  const removeproduct =cart.splice(index,1)[0];
  localStorage.setItem("cart",JSON.stringify(cart));
  Updatecarte();
 
  updateButtonstate(removeproduct.id);
}
/*cartعلشان تحفظ حاله الزرار لما اعمل ريفرش لصفحه او لما احذف منتج من الfunctionعملنا ال */
function updateButtonstate(productId) {
  
  const allmatchingbuttons = document.querySelectorAll(`.btns[data-id="${productId}"]`);
  allmatchingbuttons.forEach(buttonss=>{
    buttonss.classList.remove(`actives`);
    /*علشان كدا هو هيضيف زرار تانى ومش هيشتغل<button>كان لازم نضيفها من غير  */
    buttonss.innerHTML=` add to cart`
    
    addtocart(selctedId);
  })
}
/*cartالمنتجات تفضل ظهر فى الrefershعلشان لما اعملfunction Updatecarte()شغلت */

Updatecarte();

/*change */
function getdevice(e){
  console.log(e);
}
getdevice();
////////////////////////////////////////////////////////////////////

var favorit =document.querySelector(".products");

fetch('products.json')
  .then(Response => Response.json())
  .then(data => {
    const addtofavorit = document.querySelectorAll(".ii");
    addtofavorit.forEach(Button => {
      Button.addEventListener("click", (event) => {
        const productId = event.target.getAttribute(`data-id`);
        const selectedproduct = data.find(product => product.id == productId);
        addtofavoritFunction(selectedproduct);
      })
      
    })
  })

function addtofavoritFunction(product) {
  let favorit = JSON.parse(localStorage.getItem(`favorit`)) || [];
  favorit.push({ ...product, quantity: 1 });
  localStorage.setItem("favorit", JSON.stringify(favorit));
  Updatofavorit();
}

function Updatofavorit() {
  
  const ffe = document.getElementById("ffe");
  if (!ffe) return; // تحقق من وجود العنصر

  let favorit = JSON.parse(localStorage.getItem("favorit")) || [];
  let html = '';
  favorit.forEach((item, index) => {
    html += `
      <div class="item_cart col-12 col-lg-3 col-md-5 col-sm-12 bg-red">
        <img src="${item.img}" alt="">
        <div class="content">
          <h4>${item.name}</h4>
        </div>
        <button class="delete-item" data-index="${index}"><i class="fa-solid fa-trash-can"></i></button>
      </div>
    `;
  });
  ffe.innerHTML = html;
  const badgefavorit = document.querySelector(".badge_favorit");
  if (badgefavorit) {
    console.log("badgefavorit موجود");
    badgefavorit.innerHTML = favorit.length;
  } else {
    console.log("badgefavorit غير موجود");
  }
  const deleteButtons = document.querySelectorAll(".delete-item");
  deleteButtons.forEach(buttonss => {
    buttonss.addEventListener(`click`, (event) => {
      const itemindex = event.target.closest(`.delete-item`).getAttribute(`data-index`);
      removefromfavorit(itemindex);
    })
  })
 
}

function removefromfavorit(index) {
  let favorit = JSON.parse(localStorage.getItem(`favorit`)) || [];
  favorit.splice(index, 1);
  localStorage.setItem("favorit", JSON.stringify(favorit));
  Updatofavorit();
}

Updatofavorit();
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
