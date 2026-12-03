for (let i= 1; i <= 5; i++){
  console.log(i);
}

const fruits = ["apple", "banana", "cherry"];

for (const fruit of fruits){
  console.log("I like " + fruit);
}




const sumArray = (numbers) => {
let total = 0;

for (let i = 0; i < numbers.length; i++){
	total = total + numbers[i];
}

return total;

};

console.log(sumArray([1, 2, 3, 4]));
console.log(sumArray([10, 20]));



