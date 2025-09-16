// Exercise 1

function capitalizeWords(str) {
    return str
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

const input = "the quick brown fox";
const result = capitalizeWords(input);
console.log(result);


// Exercise 2

function max(a, b, c) {
    if (a >= b && a >= c) {
        return a;
    } else if (b >= a && b >= c) {
        return b;
    } else {
        return c;
    }
}

console.log(max(1, 0, 1));
console.log(max(0, -10, -20));
console.log(max(1000, 510, 440));


// Exercise 3

function right(str) {
    if (str.length < 3) {
        return str;
    }
    let lastThree = str.slice(-3);
    let rest = str.slice(0, str.length - 3);
    return lastThree + rest;
}

console.log(right("Python"));
console.log(right("JavaScript"));
console.log(right("Hi"));


// Exercise 4

function array_max_sum(arr, k) {
    if (arr.length < k) return null;
    let max_sum = 0;
    for (let i = 0; i < k; i++) {
        max_sum += arr[i];
    }

    let current_sum = max_sum;
    for (let i = k; i < arr.length; i++) {
        current_sum += arr[i] - arr[i - k];
        max_sum = Math.max(max_sum, current_sum);
    }

    return max_sum;
}

console.log(array_max_sum([1, 2, 3, 14, 5], 2));
console.log(array_max_sum([2, 3, 5, 1, 6], 3));
console.log(array_max_sum([9, 3, 5, 1, 7], 2));



