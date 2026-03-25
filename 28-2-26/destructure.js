// let book=['modern javascript','500',1500,['js publication',2015]]
// // console.log(book[0]);

// let[book_title,book_price,page,[publication_name,publication_year]]=book
// console.log(book_title);
// console.log(book_price);
// console.log(page);

// console.log(publication_year);





// let book=['red','green','yellow','blue']
// // let [first, ,third]=book
// // console.log(first,third);
// let [first,...rest]=book
// console.log(first,rest);
let book={
    book_title:'modern javascript',
    price:500,
    pages:1500,
    publication:{
        pub_name:'js publication',
        pub_year:2015
    }
}


let {book_title,price,pages,publication:{pub_name,pub_year}} =book
console.log(book_title);
console.log(pub_name);



