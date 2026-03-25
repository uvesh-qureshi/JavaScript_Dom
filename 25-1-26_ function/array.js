

// let programming_language=['c','python','java','react']
// // programming_language.splice(2,0,'django')
// // console.log(programming_language);
// programming_language.splice(2,1,'react')
// console.log(programming_language);

// let frontend=['Html','css','Javascript','Bootstrap','JQuery']
// frontend.splice(4,0,'React')
// console.log(frontend);
// // console.log(frontend[1]);


// // console.log(frontend.splice(3,2));
// console.log(frontend.length);





// join(): array to string it all not update the original array



// let frontend=['html','css','javascript','bootstrap','Jquery']


// let arr=frontend.join(", ")
// console.log(arr);

// split():string to array,this methos will not update the origin array 

// let frontent='frontent';
// let str=frontent.split("")
// let str1=frontent.split(" ")

// console.log(str,str1);



// slice()

// let arrOfNum=[10,5,78,25,34,12,16,45,30]
// // let arrq=arrOfNum.slice(0,4)
// let arrq=arrOfNum.slice(3,7)

// console.log(arrq);





// let arr=[1,2,3,4,5]
// let newArr=[]

// for(let i=0;i<arr.length;i++){
//     newArr[i]=arr[i] * 2
// }
// console.log(newArr);





// let arr=[1,2,3,4,5]
// // find the  [1,4,9,16,25]

// let newArr=[]
// for(let i=0;i<arr.length;i++){

//     newArr[i]=arr[i] **2
// }
// console.log(newArr);


// let arr=[1,3,5,7,11]
// let newArr=[]
// for(let i=0;i<arr.length;i++)
// {
//     newArr[i]=arr[i]**2
// }
// console.log(newArr);


// let arr=[1,2,3,4,5,6]
// let evenNum=[]
// for(let i=0;i<arr.length;i++){
//     if(arr[i]%2===0){
//         evenNum.push(arr[i])
//     }
// }
// console.log(evenNum);



// let arr=[2,4,5,6,7,8,9,11]
// let newwArr=[]
// for(let i=0;i<arr.length;i++){
//     if(arr[i]%2===0){
//         newwArr.push(arr[i])
//     }
// }

// console.log(newwArr);




// let arr=[1,3,4,5,6,7,8,9,13,11,15]
// let newArr=[]
// for(let i=0;i<arr.length;i++){
//     if(arr[i]%2==1){
//         newArr.push(arr[i])

//     }
// }

// console.log(newArr);
// let arr=[1,3,4,5,6,7,8,9,13,11,15]
// let newArr=[]
// for(let i=0;i<arr.length;i++){
//     if(arr[i]>8){
//         console.log(newArr);
        
//     }
// }

// let arr=[1,3,4,5,6,7,8,9,13,11,15]





// for(let i=0;i<=arr.length;i++){
//     if(arr[i]%2===0){
//         console.log(arr[i]);
        
//     }
 
// }



// let arr=[1,3,4,5,6,7,8,9,13,11,15]
// let sum=0
// for(let i=0;i<arr.length;i++){
//     sum+=arr[i]

// }
// console.log(sum);

// let arr =[2,3,4,5,6,7,8]
// let sum=0
// for(let i=0;i<arr.length;i++){
//     sum=sum+arr[i]
// }
// console.log(sum);



// let arr=[1,2,3,4,5,6]
// let find=4

// for(i=0;i<arr.length;i++){
//     if(arr[i]==find){
//         console.log("element is  exit :",arr[i]);
   
//     }
// }




// let arr=[1,2,3,4,5,6,7,8]
// let find=5

// let fount=true
// for(let i=0;i<arr.length;i++){
//     if(arr[i]==find){
//         console.log('array is  exit :',arr[i]);
//         fount=true
//         break;

//     }
// }

// if(fount==false){
//     console.log('error is not insert ');
    


// }



// let arr=[1,2,3,4,5,6,4]
// let find=4
// let count=0
// for(let i=0;i<arr.length;i++){
//     if(arr[i]==find){
//         count++;
//     }
// }
// console.log(count);

// let arr1 = [1,2,3];
// let arr2 = [...arr1];
// arr2.push(8)
// console.log(arr2);



// let arr=[1,2,3,4,5,6,7]
// console.log("index of 4:",arr.indexOf(4));
// console.log('sorting array is:',arr.sort());
// console.log('rever array of ',arr.reverse());


// let arr=[1,2,3,4,5,6,7]

// let 


// let str='javascript';
// let revrsed=str.split('').reverse().join("")
// console.log(revrsed);



// let a=[1,2,3]
// let b=[2,3,4]
// let newArr=[]
// for(let i=0;i<a.length;i++){
//     for(let j=0;j<b.length;j++){
//         if(a[i]==b[j]){
//             newArr.push(a[i])
//             break;
            
            
//         }
//     }
// }
// console.log(newArr);

// let a=[1,2,3,4]
// let b=[2,3,4,5]

// let newArr=[]

// for(let i=0;i<a.length;i++){
//     for(let j=0;j<b.length;j++){
//         if(a[i]==b[j]){
//             newArr.push(a[i])
//             break;
//         }

//     }


// }
// console.log((newArr));


// let arr1=[2,3,4,5,6,7,8]
// let arr2=[1,2,3,4,5,6,7,8]

// let arr3=[]
// for(let i=0;i<arr1.length;i++){
//     for(let j=0;j<=arr2.length;j++){
//         if(arr1[i]==arr2[j]){
//             arr3.push(arr1[i])
//         }

//     }

// }






// console.log(
//     arr3
// );

// let a1 = [1, 2, 2, 3, 4];
// let unique = [];

// for (let i = 0; i < a1.length; i++) {
//     let isDuplicate = false;

//     for (let j = 0; j < unique.length; j++) {
//         if (a1[i] === unique[j]) {
//             isDuplicate = true;
//             break;
//         }
//     }

//     if (!isDuplicate) {
//         unique.push(a1[i]);
//     }
// }

// console.log(unique); // [1, 2, 3, 4]

