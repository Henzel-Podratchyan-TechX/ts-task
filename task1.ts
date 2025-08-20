// Create a TypeScript program that calculates the area of a rectangle using type annotations
// Write a function that takes a variable number of arguments 
// (using rest parameters) and returns their sum
// Create an enum for days of the week and print the current day

function calculateArea(width: number, height: number): number {
    return width * height;
}

function sum(...numbers: number[]): number {
    let sum: number = 0;
    for (let num of numbers) {
        sum += num;
    }
    return sum;
}

enum DaysOfWeek {
    Monday,
    Tuesday,
    Wednesday,
    Thursday,
    Friday,
    Saturday,
    Sunday
}

function getCurrentDay(): DaysOfWeek {
    const today = new Date();
    switch (today.getDay()) {
        case 0:
            return DaysOfWeek.Sunday;
        case 1:
            return DaysOfWeek.Monday;
        case 2:
            return DaysOfWeek.Tuesday;
        case 3:
            return DaysOfWeek.Wednesday;
        case 4:
            return DaysOfWeek.Thursday;
        case 5:
            return DaysOfWeek.Friday;
        case 6:
            return DaysOfWeek.Saturday;
        default:
            return DaysOfWeek.Sunday;
    }
}

console.log(calculateArea(5, 10));
console.log(sum(...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));
console.log(getCurrentDay());
