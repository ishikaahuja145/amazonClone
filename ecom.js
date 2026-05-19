

let totalcost = 0;
let listofitems = [];
function additem(item,price){
    listofitems.push(item);
    totalcost+=Number(price);
    const cartContainer = document.querySelector(".cart-container");

const newItem = document.createElement("div");
newItem.classList.add("cart-item");

newItem.innerHTML = `
    <div class="desc">${item}</div>
    <div class="price">$ ${price}</div>
`;

cartContainer.appendChild(newItem);
    display();
}
function display(){
    const totalDisplay = document.getElementsByClassName("total-cost")[0];
    totalDisplay.innerText = "Total: $" + totalcost;
}
function clearcart(){
    totalcost = 0;
    document.querySelector(".cart-container").innerHTML = "";
    const totalDisplay = document.getElementsByClassName("total-cost")[0];
    totalDisplay.innerText = "Total: $" + totalcost;
}
