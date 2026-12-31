
// Lab 33: Favourite Things

const favourites = ["Python", "Java", "JavaScript", "HTML", "CSS"];

console.log("Favourite Things:", favourites);
console.log("First Element:", favourites[0]);
console.log("Last Element:", favourites[favourites.length - 1]);
console.log("Total Elements:", favourites.length);

favourites[2] = "C++";
favourites.push("SQL");

console.log("Updated Array:", favourites);
