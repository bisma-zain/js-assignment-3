// var fruits = ["Apple", "Banana", "Mango", "Orange"];


// console.log(fruits[2]);   


// fruits[1] = "Grapes";
// console.log(fruits);  


// fruits[fruits.length - 1] = "Pineapple";
// console.log(fruits);



// var colors = ["Red", "Blue", "Green"];


// colors.push("Yellow", "Purple");
// console.log(colors);  


// var removedColor = colors.pop();
// console.log("Removed Element:", removedColor);


// console.log("Final Array:", colors);



// var names = ["Ali", "Sara", "Noor"];


// names.unshift("Zoha", "Areeba");
// console.log(names);


// var removedName = names.shift();
// console.log("Removed Element:", removedName);

// console.log("Final Array:", names);




// var students = ["Zoha", "Rubina", "Huma", "Bisma"];


// students.splice(2, 1);
// console.log("After Removing Huma:", students);


// students.splice(1, 1, "Ayesha");
// console.log("After Replacing Rubina:", students);


// students.splice(2, 0, "Alishba", "Momina");
// console.log("After Inserting Alishba & Momina:", students);



// var animals = ["Dog", "Cat", "Elephant", "Tiger", "Lion"];


// var firstThree = animals.slice(0, 3);
// console.log("First Three:", firstThree);


// var lastTwo = animals.slice(-2);
// console.log("Last Two:", lastTwo);


// console.log("Original Array:", animals);



var numbers = [10, 20, 30, 40, 50];


numbers.push(60);
numbers.unshift(5);
console.log("After Adding 5 & 60:", numbers);


numbers.pop();
console.log("After Removing Last Element:", numbers);


numbers.splice(1, 1, 25);
console.log("After Replacing 2nd Element with 25:", numbers);


var middleThree = numbers.slice(1, 4);
console.log("Middle Three Elements:", middleThree);


console.log("Final Numbers Array:", numbers);