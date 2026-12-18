const games = ["minecraft","gta","fifa"];
games[0]="roblox";
games.pop();
games.shift()
console.log (games);
console.log (games[0]);
console.log (games[2]);
console.log (games.length);

const myGames = ["Minecraft", "GTA", "FIFA", "Roblox"];
console.log(myGames.includes("GTA"));
console.log(myGames.indexOf("Roblox"));
console.log (myGames.slice(0,2));
console.log (myGames.splice(2,1));
console.log (myGames);

const gameinfo= {
    name: "Resident Evil",
    genre: "Survival Horror",
    year: 1996,
    price: 30,
    developer :{
         name: "Capcom",
         country: "Japan"
    }
}
console.log (`
    ${gameinfo.name}
    ${gameinfo.year}
    ${gameinfo.price}
`);


gameinfo.price=50;
gameinfo.platform="PC";
delete gameinfo.genre;
console.log (gameinfo);
//console.log (gameinfo.year);
//console.log (gameinfo.price);
console.log(`
    ${gameinfo.developer.name}
    ${gameinfo.developer.country}`
);

const residentGames = [
    {
        name: "Resident Evil 2",
        year: 1998,
        developer: "Capcom",
        platforms :["PC","playstation"]
    },
    {
        name: "Resident Evil 4",
        year: 2005,
        developer: "Capcom"
    }
];

console.log (`
    ${residentGames[0].name}
    ${residentGames[1].year}
    ${residentGames[0].developer}
`);

console.log (residentGames);