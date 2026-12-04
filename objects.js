const student = {

name: "Arda",
age:20,
city: "Warsaw",
isStudent: true

};


console.log(student.name);  // Arda
console.log(student.age); // 20

student.age = 21;  //change
student.university = "PJATK"; // add new attribute
console.log(student);



const users = [

{name: "Arda", age: 20},
{name: "Ali", age:17},
{name: "Hasan", age:25}

];

for (const user of users){
console.log(user.name + " is " + user.age + " years old.")
}



const getAdults = (users) => {
const result = [];


for(const user of users){
if (user.age >= 18 ){
result.push(user.name);
}
}

return result;
};

console.log(getAdults(users));


