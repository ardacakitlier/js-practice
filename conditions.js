const checkNumber = (number) => {
if (number > 0){
return "positive";
}else if (number === 0){
return"zero";
}else{
return"negative";
}
};

console.log(checkNumber(5));
console.log(checkNumber(0));
console.log(checkNumber(-3));

const getGrade = (score) => {
if (score >= 90){
return"A";
}else if(score >= 70){
return"B";
}else if(score >= 50){
return"C";
}else{
return"F";
}
};

console.log(getGrade(95));
console.log(getGrade(72));
console.log(getGrade(55));
console.log(getGrade(30));