// Exercise 1

// Original Code

// function greeter(myArray, counter){
//     var greetText = "Hello";
//     for (var index = 0; index < myArray.length; index++){
//         console.log(greetText + myArray[index]);
//     }
// }
//
// greeter(['Randy Savage', 'Ric Flair', 'Hulk Hogan'], 3)

// ES6 Version
const greeter = (myArray, counter) => {
    const greetText = "Hello";
    for (const name of myArray) {
        console.log(`${greetText} ${name}`);
    }
};
greeter(['Randy Savage', 'Ric Flair', 'Hulk Hogan'], 3);

/////////////////////////////////////////////////////////////////////////////

// Exercise 2

const capitalize = ([first, ...rest]) =>
    first.toUpperCase() + rest.join('');

console.log(capitalize('fooBar'));
console.log(capitalize('nodeJs'));

/////////////////////////////////////////////////////////////////////////////

// Exercise 3

const colors = ['red', 'green', 'blue'];

const capitalizedColors = colors.map(capitalize);
console.log(capitalizedColors);

/////////////////////////////////////////////////////////////////////////////

// Exercise 4

const values = [1, 60, 34, 30, 20, 5];

const filterLessThan20 = values.filter(num => num >= 20);
console.log(filterLessThan20);

/////////////////////////////////////////////////////////////////////////////

// Exercise 5

const array = [1, 2, 3, 4];

const calculateSum = array.reduce((acc, num) => acc + num, 0);
const calculateProduct = array.reduce((acc, num) => acc * num, 1);

console.log(calculateSum);
console.log(calculateProduct);

/////////////////////////////////////////////////////////////////////////////

// Exercise 6

//Super Class

class Car {
    constructor(model, year) {
        this.model = model;
        this.year = year;
    }

    details(){
        return `Model: ${this.model} Year ${this.year}`;
    }
}

class Sedan extends Car{
    constructor(model, year, balance) {
        super(model, year);
        this.balance = balance;
    }
    details(){
        return `${super.details()} has a balance of ${this.balance}`;
    }
}
const car1 = new Car("Pontiac Firebird", 1976);
console.log(car1.details());
const sedan = new Sedan('Volvo Sd', 2018, 3000);
console.log(sedan.details());

