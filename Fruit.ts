
function calculateTotal(quantity, pricePerKg) {
    return quantity * pricePerKg;
}


function Fruit(name, quantity, pricePerKg) {
    this.name = name;
    this.quantity = quantity;
    this.pricePerKg = pricePerKg;

    this.display = function() {
        const total = calculateTotal(this.quantity, this.pricePerKg);
        const status = this.quantity < 5 ? "Low Stock" : "Stock OK";

        
        let nameStr = (this.name + "          ").substring(0, 10);
        let qtyStr = (this.quantity + "    ").substring(0, 4);
        let priceStr = (this.pricePerKg + "    ").substring(0, 5);
        let totalStr = (total + "     ").substring(0, 6);

        console.log(nameStr + " | " + qtyStr + " | " + priceStr + " | " + totalStr + " | " + status);
    };
}


let f1 = new Fruit("Apple", 10, 150);
let f2 = new Fruit("Banana", 3, 50);
let f3 = new Fruit("Mango", 7, 200);
let f4 = new Fruit("Orange", 2, 80);

let fruits = [f1, f2, f3, f4];


function printHeader(loopName) {
    console.log("\n---- " + loopName + " ----");
    console.log("Fruit      | Qty  | Price | Total  | Status");
    console.log("---------- | ---- | ----- | ------ | --------");
}

printHeader("For loop");
for (let i = 0; i < fruits.length; i++) {
    fruits[i].display();
}


printHeader("While loop");
let i = 0;
while (i < fruits.length) {
    fruits[i].display();
    i++;
}


printHeader("Do-While loop");
let j = 0;
do {
    fruits[j].display();
    j++;
} while (j < fruits.length);


printHeader("For-of loop");
for (let fruit of fruits) {
    fruit.display();
}