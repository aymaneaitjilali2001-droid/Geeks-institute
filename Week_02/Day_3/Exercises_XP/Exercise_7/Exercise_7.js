let allBooks = [
    {
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        image: "https://example.com/hobbit.jpg",
        alreadyRead: true
    },
    {
        title: "Harry Potter",
        author: "J.K. Rowling",
        image: "https://example.com/harry-potter.jpg",
        alreadyRead: false
    }
];

let section = document.getElementsByTagName("section")[0];

for (let book of allBooks) {

    let bookDiv = document.createElement("div");

    let bookDetails = document.createElement("p");
    bookDetails.textContent = `${book.title} written by ${book.author}`;

    let bookImage = document.createElement("img");
    bookImage.src = book.image;
    bookImage.style.width = "100px";

    if (book.alreadyRead === true) {
        bookDetails.style.color = "red";
    }

    bookDiv.appendChild(bookDetails);
    bookDiv.appendChild(bookImage);

    section.appendChild(bookDiv);
}