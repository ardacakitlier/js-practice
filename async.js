const getData = () => {

return new Promise((resolve) => {
setTimeout(() => {
resolve("Here is your data");
},2000);
});
};


const main = async () => {
	console.log("Loading...");
	const data1 = await getData();
const data2 = await getData();
	console.log(data1);
console.log(data2);
};


main();