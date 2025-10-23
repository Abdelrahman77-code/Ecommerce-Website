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
      <div class="item_cart">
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