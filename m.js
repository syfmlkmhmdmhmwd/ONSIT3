/* ===== OFFERS SLIDER ===== */
const offers = document.querySelector('.offers-items');
const next = document.querySelector('.next');
const prev = document.querySelector('.prev');

let index = 0;

function slide(dir) {
  let total = offers.children.length;
  index = (index + dir + total) % total;
  offers.style.transform = translateX(-${index * 100}%);
}

next.onclick = () => slide(1);
prev.onclick = () => slide(-1);

setInterval(() => slide(1), 3000);


/* ===== MENU ARRAY ===== */
var menuItems = [
  {name:"Food 1", price:"$10", description:"desc", image:"PUT IMAGE"},
  {name:"Food 2", price:"$20", description:"desc", image:"PUT IMAGE"},
  {name:"Food 3", price:"$30", description:"desc", image:"PUT IMAGE"},
  {name:"Food 4", price:"$40", description:"desc", image:"PUT IMAGE"},
  {name:"Food 5", price:"$50", description:"desc", image:"PUT IMAGE"},
  {name:"Food 6", price:"$60", description:"desc", image:"PUT IMAGE"},
  {name:"Food 7", price:"$70", description:"desc", image:"PUT IMAGE"},
  {name:"Food 8", price:"$80", description:"desc", image:"PUT IMAGE"},
  {name:"Food 9", price:"$90", description:"desc", image:"PUT IMAGE"},
  {name:"Food 10", price:"$100", description:"desc", image:"PUT IMAGE"},
  {name:"Food 11", price:"$110", description:"desc", image:"PUT IMAGE"},
  {name:"Food 12", price:"$120", description:"desc", image:"PUT IMAGE"}
];

var left = document.getElementById("leftMenu");
var right = document.getElementById("rightMenu");

for(let i=0;i<6;i++){
  left.innerHTML += `
  <div class="menu-item">
    <img src="${menuItems[i].image}">
    <div>
      <h3>${menuItems[i].name} ${menuItems[i].price}</h3>
      <p>${menuItems[i].description}</p>
    </div>
  </div>`;
}

for(let i=6;i<12;i++){
  right.innerHTML += `
  <div class="menu-item">
    <img src="${menuItems[i].image}">
    <div>
      <h3>${menuItems[i].name} ${menuItems[i].price}</h3>
      <p>${menuItems[i].description}</p>
    </div>
  </div>`;
}


/* ===== GALLERY ===== */
let images = document.querySelectorAll(".img-gallery img");
let box = document.getElementById("boxContainer");
let boxItem = document.getElementById("boxItem");

images.forEach((img)=>{
  img.onclick = ()=>{
    box.style.display="flex";
    boxItem.style.backgroundImage = url(${img.src});
  }
});

document.getElementById("close").onclick = ()=>{
  box.style.display="none";
};


/* ===== FORM ===== */
document.getElementById("contactForm").onsubmit = function(e){
  e.preventDefault();

  let name = document.getElementById("name").value;

  if(name === ""){
    document.getElementById("name-error").innerText = "Enter name";
  } else {
    alert("Sent successfully");
  }
};