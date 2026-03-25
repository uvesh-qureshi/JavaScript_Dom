// let book=['modern JavaScript',500,1500,['js publiction',2015]]
// // console.log(book[0 ]);

// let[book_title,book_price,page,[publication_name,publication_year]]=book
// console.log(book_title);
// console.log(page);




// let book= ['red','green','banana','mongo']
// let [first, , ,four]=book
// console.log(four);
// let color=['red','green','yellow','blue']
// let[first, ...rest]=color
// console.log(first,rest);
let book={
    book_title:'Modern Javascript',
    price:50,
    pages:1500,
    publication:{
        pub_name:'js publication',
        pub_years:215
    }

}

let { book_title:book_name,price,pages,publication:{pub_name,pub_year}}=book;
console.log(book_name);
console.log(price);

