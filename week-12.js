const scores = [12, 18, 25, 15, 30];

const total1 = scores.reduce((acc1,sco) => {
    return acc1 + sco;
},0);
console.log(total1);


const prices = [120, 250, 80, 150, 200];

const total2 = prices.reduce((acc2,pri) => {
    return acc2 + pri;
},0);
const average = total2 / prices.length;
console.log(average);


const products = [
    { name: "Laptop", price: 2000 },
    { name: "Phone", price: 1500 },
    { name: "Mouse", price: 300 },
    { name: "Monitor", price: 1200 }
];

const total3 = products.reduce((acc3,pro) => {
    return acc3 + pro.price;
},0);
console.log(total3);


const students = [
    { name: "Ali", score: 85 },
    { name: "Sara", score: 45 },
    { name: "Reza", score: 70 },
    { name: "Mina", score: 35 },
    { name: "Arman", score: 90 }
];

const result = students.reduce((acc4,stu) => {
    if (stu.score >= 50){
        acc4.passed++;
        }
        else{
            acc4.failed++;
        }
        return acc4;
},{
    passed:0 ,
    failed:0
});
console.log(result);


const orders = [
    { product: "Laptop", price1: 2000, quantity: 2 },
    { product: "Phone", price1: 1000, quantity: 3 },
    { product: "Mouse", price1: 200, quantity: 5 },
    { product: "Monitor", price1: 1500, quantity: 1 }
];

const totalRevenue = orders.reduce ((acc5,ord) => {
    return acc5 + (ord.price1 * ord.quantity);
},0);
  console.log(totalRevenue); 

  //N.R