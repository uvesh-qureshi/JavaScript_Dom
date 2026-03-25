// //filter use when you wnat to remove element fom an array always return ab array
// // with a call back function with a para meter  to check ear element 

// //  let arr=[12,4,78,1,90,8,45,56,9,5]
// // // let filterArr=arr.filter(val=>val>10)
// // // console.log(filterArr);

// // let filterArr=arr.filter(function(val){

// //     return val > 10
// // })
// // console.log(filterArr);




// // let arr=[12,13,14,15,16,17]
// // let filter=arr.filter(function(val){
// //     return val>12
// // })

// // console.log(filter);



// let team=[
//     {
//         name:'Jack',
//         position:'Development'

//     },
//     {
//         name:'Email',
//         position:'HR'
//     },
//     {
//         name:'Bob',
//         position:'Development'
//     },
//     {
//         name:'john',
//         position:'Manager'
//     },
//     {
//     name :'Alice',
//     position:'Deveopmnet'
   
//     }
// ]

// let development=team.filter(emp=>emp.position=== 'Development')
// console.log(development);


// let arr=[12,4,78,1,90,8,45,56,9,5]

// let filter=arr.filter(num=>num %2===0)
// console.log(filter);






// MAp transform error  length is not change

// let arr=[1,2,3,4,5,6]
// let map=arr.map((val)=>{
//     return val * val
// })
// console.log(map);



// let arr=[1,2,3,4,5,6,7]
// // let map=arr.map(val=>val*val)

// let map=arr.map(val=>val*2)

// console.log(map);




// find in array




// let arr=[40,5,23,58,105,405]

// let findElm=arr.find(elm=>elm>100 )
// console.log(findElm);

// let arr=[40,5,23,58,105,405]

// let find=arr.find((val)=>{
//     return val>100
// })
// console.log(find);



// reduce method



// let arr=[1,2,4,6,8,9]
// let res=0
// for(let i=0;i<arr.length;i++){
//     res=res+arr[i]
// }
// console.log(res);



// let arr=[1,2,3,4,5]
// let sum=arr.reduce((total,num)=>{
//     return total+num
// },12)
// console.log(sum);



// let data=[10,'a','20','b',30]
// let sum=data.reduce((total,item)=>{
//     return typeof item==='number'?total+item:total;
// },0)
// console.log(sum);
