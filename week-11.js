const players = [
    { name: "Ali", score: 45 },
    { name: "Sara", score: 90 },
    { name: "Reza", score: 75 },
    { name: "Mina", score: 95 }
];
const result1 = players.find(player => player.score > 80);
console.log(result1);


const products = [
    { name: "Laptop", price: 45000 },
    { name: "Mouse", price: 800 },
    { name: "Monitor", price: 12000 },
    { name: "Keyboard", price: 2500 },
    { name: "Phone", price: 30000 }
];
const result2 = products.filter(function(product){
    return product.price > 5000;
});
console.log(result2);


const students = [
    { name: "Sara", score: 18 },
    { name: "Ali", score: 12 },
    { name: "Mina", score: 20 },
    { name: "Reza", score: 15 },
    { name: "Nima", score: 9 }
];
const result3 = students.filter(function(student){
    return student.score > 15;
    
})
    .map(function(student){
        return student.name;
    });
console.log(result3);


const games = [
    { title: "Minecraft", rating: 9, year: 2011 },
    { title: "GTA V", rating: 8, year: 2013 },
    { title: "FIFA 20", rating: 7, year: 2019 },
    { title: "Resident Evil 4", rating: 10, year: 2023 },
    { title: "Roblox", rating: 6, year: 2006 },
    { title: "The Last of Us", rating: 9, year: 2022 }
];
const result4 = games
.filter (game => game.rating >= 8)
.map (game => game.title);
console.log(result4);

//N.R