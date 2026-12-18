/*Week 10: Manual Debugging

Learning to identify, analyze, and fix bugs in JavaScript through hands-on challenges.*/


/* Week 10: Manual Debugging

Learning to identify, analyze, and fix bugs
in JavaScript through hands-on challenges.
*/

// Debug Challenge 01
// Goal: Calculate the total price of two games.
// Bug: Subtraction was used instead of addition.
// Fix: Replaced (-) with (+).

const game1 = 50;
const game2 = 30;

// Original (Buggy) Code:
// const total = game1 - game2;

// Fixed Code:
const total = game1 + game2;

console.log(total); // 80



// Debug Challenge 02
// Goal: Display the name of the last game in the array.
// Bug: Used index 3 instead of index 2.
// Fix: Changed the index from 3 to 2.

const games = ["Minecraft", "GTA", "FIFA"];

// Original (Buggy) Code:
// const lastGame = games[3];

// Fixed Code:
const lastGame = games[2];

console.log(lastGame); // FIFA



// Debug Challenge 03
// Goal: Calculate the player's total score.
// Bug: Used a string ("50") instead of a number (50).
// Fix: Removed quotation marks from 50.

const player = {
    name: "Leon",
    score: 100
};

// Original (Buggy) Code:
// player.score = player.score + "50";

// Fixed Code:
player.score = player.score + 50;

console.log(player.score); // 150



// Debug Challenge 04
// Goal: Display all games in the array.
// Bug: Used <= games.length, causing one extra iteration.
// Fix: Changed the condition to <= games.length - 1.

const mygames = ["Minecraft", "GTA", "FIFA"];

// Original (Buggy) Code:
// for (let i = 0; i <= games.length; i++) {
//     console.log(games[i]);
// }

// Fixed Code:
for (let i = 0; i <= mygames.length - 1; i++) {
    console.log(mygames[i]);
}

// Output:
// Minecraft
// GTA
// FIFA



// Debug Challenge 05
// Goal: Display the character's role.
// Bug: Used an incorrect property name (Role instead of role).
// Fix: Changed Role to role (JavaScript is case-sensitive).

const character = {
    name: "Ada Wong",
    role: "Agent"
};

// Original (Buggy) Code:
// console.log(character.Role);

// Fixed Code:
console.log(character.role); // Agent



// Debug Challenge 06
// Goal: Calculate the average score of three players.
// Bug: Replaced totalScore instead of accumulating scores.
// Fix: Added each score to the previous total.

const matchScores = [80, 95, 70];

let totalScore = 0;

// Original (Buggy) Code:
// for (let i = 0; i <= matchScores.length - 1; i++) {
//     totalScore = matchScores[i];
// }

// Fixed Code:
for (let i = 0; i <= matchScores.length - 1; i++) {
    totalScore = totalScore + matchScores[i];
}

const averageScore = totalScore / matchScores.length;

console.log(averageScore); // 81.666...7




// Debug Challenge 07
// Goal: Calculate the total score of players with scores above 70.
// Bug: Replaced the previous total instead of accumulating scores.
// Fix: Added each qualifying score to the previous total.

const playerScores = [85, 60, 90, 45, 70];

let qualifiedTotal = 0;

// Original (Buggy) Code:
// for (let i = 0; i <= playerScores.length - 1; i++) {
//     if (playerScores[i] > 70) {
//         qualifiedTotal = playerScores[i];
//     }
// }

// Fixed Code:
for (let i = 0; i <= playerScores.length - 1; i++) {
    if (playerScores[i] > 70) {
        qualifiedTotal = qualifiedTotal + playerScores[i];
    }
}

console.log(qualifiedTotal); // 175




// Debug Challenge 08
// Goal: Display the original agent's name without changing it.
// Bug: selectedAgent and agent referenced the same object.
// Fix: Created an independent shallow copy using Spread Syntax.

const agent = {
    name: "Ada Wong",
    role: "Agent"
};

// Original (Buggy) Code:
// const selectedAgent = agent;

// Fixed Code:
const selectedAgent = { ...agent };

selectedAgent.name = "Leon";

console.log(agent.name); // Ada Wong




// Debug Challenge 09
// Goal: Display all game names in the array.
// Bug: Used i + 1, which accessed the next element.
// Fix: Removed + 1 to access the current element.

const gameList = ["Minecraft", "GTA", "FIFA"];

// Original (Buggy) Code:
// for (let i = 0; i <= gameList.length - 1; i++) {
//     console.log(gameList[i + 1]);
// }

// Fixed Code:
for (let i = 0; i <= gameList.length - 1; i++) {
    console.log(gameList[i]);
}

// Output:
// Minecraft
// GTA
// FIFA





// Debug Challenge 10
// Goal: Display all character names.
// Bug: Used an unnecessary if condition and continue statement,
// which skipped Ada Wong.
// Fix: Removed the condition and continue statement.

const characterNames = ["Leon", "Ada", "Claire"];

// Original (Buggy) Code:
// for (let i = 0; i <= characterNames.length - 1; i++) {
//     const currentName = characterNames[i];
//
//     if (currentName === "Ada") {
//         continue;
//     }
//
//     console.log(currentName);
// }

// Fixed Code:
for (let i = 0; i <= characterNames.length - 1; i++) {
    const currentName = characterNames[i];
    console.log(currentName);
}

// Output:
// Leon
// Ada
// Claire




// Debug Challenge 11
// Goal: Increase Ada Wong's score by 50.
// Bug: The calculation was performed but its result wasn't saved.
// Fix: Updated the score directly inside the function.

const playerData = {
    name: "Ada Wong",
    score: 100
};

// Original (Buggy) Code:
// function updateScore(player, bonus) {
//     player.score + bonus;
// }

// Fixed Code:
function updateScore(player, bonus) {
    player.score = player.score + bonus;
}

updateScore(playerData, 50);

console.log(playerData.name);  // Ada Wong
console.log(playerData.score); // 150

// Output:
// Ada Wong
// 150




// Debug Challenge 12
// Goal: Display the name of the player with the highest score.
// Bug: Used the wrong comparison operator.
// Fix: Changed < to >.

const playersFinal = [
    { name: "Leon", score: 85 },
    { name: "Ada", score: 95 },
    { name: "Claire", score: 90 }
];

let bestPlayer = playersFinal[0];

// Original (Buggy) Code:
// for (let i = 1; i < playersFinal.length; i++) {
//     if (playersFinal[i].score < bestPlayer.score) {
//         bestPlayer = playersFinal[i];
//     }
// }

// Fixed Code:
for (let i = 1; i < playersFinal.length; i++) {
    if (playersFinal[i].score > bestPlayer.score) {
        bestPlayer = playersFinal[i];
    }
}

console.log(bestPlayer.name); // Ada

// Output:
// Ada
