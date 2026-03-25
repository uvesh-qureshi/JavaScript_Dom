// let arr1=[1,2,3,4,5]
// let arr2=[...arr1,6,7,8,9,10]
// let arr3=[...arr1,...arr2]
// console.log(arr3);

// console.log(arr2);

// function sum(...args){

    
// }
// sum(12,23,45)
// function sum(...args){
//     let res=0;
//     for(let i=0;i<args.length;i++){
//         res=res+args[i]
//     }
//     console.log(res);
    
// }
// sum(10,20,30)

// sum(20,450)
// sum(35,56)


// function showDetail(name,age,...hobbies){
//     console.log(name,age,hobbies);
    
// }
// showDetail('uvesh','23','cricket','play','proble siolveingn')



function sum(...args){
    let res=0
    for(let i=0;i<args.length;i++){
        res=res+args[i]
    }
console.log(res);


    
}
sum(12,34,46)


sum(23,45)