// let n=prompt("enter the number");
// for(let i=1;i<=n;i+=2){
//     console.log(i);
// }

// let stud={
//     name:"rohan",
//     age:22,
//     weight:45

// }

// const name={
//     1:"a",
//     2:"b",
//     true:"c",
//     undefined:"e"
// };

// const student={
//     name:"rohan",
//     age:23,
//     marks:9.42,
//     city:"alibag"
// };

// const classInfo={
//     roan:{
//         rollNo:10,
//         age:32
//     },
//     sahil:{
//         rollNo:13,
//         age:345

//     },
//     sheetal:{
//         rollNo:15,
//         age:36
//     }
// }

// //prograam to generate nd guess the raandomnumber 
// let max=prompt("Enter the maximum size");
// let times=prompt("enter how many times do you want to play")
// let i=0;
// do{
//     let no=prompt("guess the nummber");
//     let num=Math.floor(Math.random()*max+1);
//     console.log(num)
//     if(no==num){
//         alert("you guess it correctly")
//     }else{
//         alert("wrong guess num is "+ num);
//     }
//     i++;
// }while(i<=times);

// // program to generaate the dice
// let dice=Math.floor(Math.random()*6+1)

// // create the object car
// let car={
//     name:"sierra",
//     model:"Tata",
//     color:"blue"
// } 
// console.log(car.name)

// // create object person 
// let person={
//     name:"rohan",
//     age:23,
//     city:"mumbai"
// }

// let age =prompt("enter your age");
// function isAdult(){
//     if(age<18){
//         console.log("not adult");
//     }
//     else
//         console.log("yes adult")
// }

// isAdult();

// function for the dice
// function RollDice(){
//     return Math.floor(Math.random()*6+1);
// }
// let val=RollDice();
// console.log(val);

// // functin with paraameters
// function greet(name){
//     console.log(`hello and welcome ${name}`)
// }

// let name="rohan"
// greet(name);

// // function to print the avg of three numbers 
// let n1=Number(prompt("eneter the first nummber"));
// let n2=Number(prompt("eneter the first nummber"));
// let n3=Number(prompt("eneter the first nummber"));

// function avg(n1,n2,n3){
//     console.log(Math.floor((n1+n2+n3)/3));
// }
// avg(n1,n2,n3);

// // function that prints the able of number
// function PrintTable(num){
//     for(i=1;i<=10;i++){
//         console.log(`${num}x${i}=${i*num}`);
//     }
// }
// let num=prompt("enter the number");
// PrintTable(num);

// // funcron to reeturn the concatination of the strin in array 
// let arr =["rohan","shyam","sameer","ram"]
// // let str="";
// function concat(arr){
//     let str="";
//     for(name in arr){
//         str=str+arr[name];
//     }
// return str;
// }
// console.log(concat(arr));

//  function to return arrey element larger than the given number 
// let num=prompt("enter the number");
// let arr=[3,5,6,8,9,0,23,65,24,12,45];

// function largerEl(arr ,num){
//     for(let i=0;i<=arr.length;i++){
//         if(arr[i]>num){
//             console.log(arr[i]);
//         }
       
//     }
// }

// largerEl(arr,num);

// // function to extract the unique characters from string 
// let str="abcgegd"
// function printUnique(str){
//     let uStr=str[0];
//     let cnt=0;
//     for(let i=1;i<=str.length;i++){
//         for(let j=0;j<=uStr.length;j++){
//             if(uStr[j]==str[i]){
//                 cnt=1;
//                 break;
//             }
//         }
//         if(cnt==0){
//             uStr=uStr+str[i];
//         }
//     }
//     return uStr;
// } 
// console.log(printUnique(str));

// function thaat accept a list of country name as input and return the longest
let county =countryInp();
// console.log(countryInp());
function countlarg(country ){
    let max=0;
    let maxidx;
    for(let i=0;i<=country.length-1;i++){
        if(country[i].length>max){
            max=country[i].length
            maxidx=i;
        }
    }
    console.log(`the countrry is ${country[maxidx]}`)
}
countlarg(county);

function countryInp(){
    let n=prompt("entter the  size of array");
    let arr=[];
    for(let i=0 ;i<=n-1;i++){
        let temp=prompt("eneter the name of the  country");
        arr[i]= temp;
    }
    return arr
}