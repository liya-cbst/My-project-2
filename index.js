//findMax
function  findmax(numbers){
    return Math.max(...numbers);
}
console.log(findmax([5,15,20,30]));

//countwords
function countwords(str){
    return str.trim().split(/\s+/).length;
}
console.log(countwords("Hello world from javascript" ));

//calculateDifference
function calcuteDifference(a,b){
    return a-b;
}
console.log(calcuteDifference(30,20));

//filterEvenNumbers
function filterEvenNumbers(numbers){
    return numbers.filter(num=> num % 2===0);

}
console.log(filterEvenNumbers([1,2,3,4,5,6,8]));

//sortArrayDescending
function sortArrayDescending(numbers){
    return numbers.sort((a,b)=> b-a);   
}
console.log(sortArrayDescending([4,2,8,9,7,1]));

//reverseString
function reverseString(str){
    return str.split("").reverse().join("");
}
console.log(reverseString("Hello"));

//sumArray
function sumArray(numbers){
    return numbers.reduce(( total,num)=> total+num,0);
}
console.log(sumArray([30,20,50,45]));