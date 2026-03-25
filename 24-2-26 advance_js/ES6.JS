// let sum=(a,b,c)=>{
//     return a+b+c
// }

// console.log(sum(12,3,4));




// let sum=(num1,num2)=>num1+num2
// console.log(sum(10,34));



// let substraction=(num1,num2)=>num1-num2
// console.log(substraction(40,10));
  let square=(num1)=>num1*num1
  console.log(square(5));
  


// window.addEventListener('click',()=>{
//     alert('i m uvesh')
// })


// // reverse string in rever
// let reverseStr=str=>str.split("").reverse().join("")
// console.log(reverseStr('javaScript '));

// let data = [10, 20, 30, 40, 'hello', 'bye', 50];

// let getSum = arr => {
//     let sum = 0; 

//     for (let i = 0; i < arr.length; i++) {
//         if (typeof arr[i] === 'number') {
//             sum = sum + arr[i];
//         }
//     }

//     return sum;
// };

// console.log(getSum(data)); 


// let data=[10,20,40,50,60,440,'sumit','tarun','raji']


// let getsum= arr=>{
//     let sum=0
//     for(let i=0;i < arr.length;i++){
//         if(typeof arr[i]==='number'){
//             sum=sum+arr[i]
//         }
//     }
//     return sum
// // }
// // console.log(getsum(data));
// let sum=(a,b)=>{
//     return a+b

// }
// console.log(sum(10,30));


// let arr1=[1,2,3,4,5,6]
// let arr2=[6,,7,8,9,10,11]
// let arr3=arr1.concat(arr2)
// console.log(arr3);





// let arr1=[1,2,3,4,5,6]
// let arr2=[6,7,8,9,10,11]

// let mergeArr=[...arr1, ...arr2]
// console.log(mergeArr);




// function sum(...args){
//     let res=0
//     for(let i=0;i<args.length;i++){
//         res+=args[i]
//     }
//     console.log(res);
    
// }
// sum(10,20)
// sum(20,30,50)
// sum(10,40,30,50)
// sum(80,70,50,30)

// function sum(...args){
//     let res=0
//     for(let i=0;i<args.length;i++){
//         res=res+args[i]

//     }
//     console.log(res);
    
// }
// sum(20,40)
// sum(30,40,50)
// sum(12,34,56)

function showDetail(name,age,...hobbies){
    console.log(name,age,hobbies);
    
}
showDetail('uvesh',30,'playercricket','footboll','prollem solve')