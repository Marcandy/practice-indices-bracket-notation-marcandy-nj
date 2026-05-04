// Task 1: Create a 2D array with 9 books and/or movies
let library = [
  ["Dune", "1984", "The Hobbit"],              // Shelf 0
  ["Inception", "Interstellar", "The Matrix"], // Shelf 1
  ["Sapiens", "Atomic Habits", "Educated"]     // Shelf 2
];

// Task 2: Log every element with hardcoded brackets
console.log(library[0][0]); // Dune
console.log(library[0][1]); // 1984
console.log(library[0][2]); // The Hobbit
console.log(library[1][0]); // Inception
console.log(library[1][1]); // Interstellar
console.log(library[1][2]); // The Matrix
console.log(library[2][0]); // Sapiens
console.log(library[2][1]); // Atomic Habits
console.log(library[2][2]); // Educated

// Task 3: Log every element using variables `row` and `item` as loop counters
for (let row = 0; row < library.length; row++) {
  for (let item = 0; item < library[row].length; item++) {
    console.log(library[row][item]);
  }
}

// Task 4: Loop that prints all items on the second shelf
for (let i = 0; i < library[1].length; i++) {
  console.log(library[1][i]);
}
