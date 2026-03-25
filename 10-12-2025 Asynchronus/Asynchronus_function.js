// // promise :A promise is a object tat represtedsn thefuture result of an asynchronus
// operation it 
// i will give you result latest ->success or failure
// promise has 3 state
//1.pending
//2.cResolve -data fetched
//3. Reject-error

// Async-await:top of promise modern promise


// const promise=new Promise((resolve,reject)=>{
//     let success=true
//     if(success){
//         resolve('successfull Complte')

//     }else{
//         reject('task is not complete')
//     }
// })

// promise.then(res=>console.log(res))  //success
// .catch(err=>console.log(err) //error
// )



// const promise=new Promise((resolve,reject)=>{
//     let success=true;
//     if(success){
//         resolve('successfull data')
//     }else{
//         reject('succeffull is not')
//     }
// })
// promise
// .then(res=>console.log(res))
// .catch(error=>console.log(error)
// )


// const promise=new Promise((resolve,reject)=>{
//     let x=18

//     if(x%2==0){
//         resolve('number is sum')
//     }else
//         reject('number is not sum')
// })
// promise
// .then(res=>console.log(res))
// .catch(err=>console.log(err)
// )



// const dataPromise=new Promise((res)=>{
//     setTimeout(()=>{
//         res('Correct value')
//     },2000)
// })
// dataPromise
// .then(res=>console.log(res)
// )


// what is fetch method




// const fectchData=()=>{
//     return new Promise((reslove,reject)=>{
//         fetch('https://fakestoreapi.com/products')
//         .then(response=>response.json())
//         .then(res=>reslove(res))
//         .catch(err=>reject(err))
//     })
// }
// fectchData()
// .then(res=>console.log('User Data',res)
// )
// .catch(err=>console.log('error data',err)
// )



// const url='https://fakestoreapi.com/products'


// const fetchData=()=>{
//     return new Promise((resolve,reject)=>{
//         fetch(url)
//         .then(response=>response.json())
//         .then(res=>resolve(res))
//         .catch(rej=>reject(rej))

//     })

// }
// fetchData()
// .then(res=>console.log('asudfg',res)
// )
// .catch(rej=>console.log('scdf',rej)
// )




// async-await:try ,catch


// async function fetchData(){

//     try{
//         const response=await fetch('https://fakestoreapi.com/products')
//         const data= await response.json()
//         console.log(data);
        

//     }
    
// catch(err){
//     console.log('error',err);
    
// }
// }
// fetchData()




async function fetchData(){
    try{
        const response=await fetch('https://fakestoreapi.com/products')

        const data=await response.json()
        console.log(data);
        

    }
    catch(error){
        console.log('error',error);
        
    }
}
fetchData()