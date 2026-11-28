let myLibrary = [];
const books_container = document.getElementById("books-container");
const submit_form = document.getElementById("submit-form");
const add_new = document.getElementById("add-new");

add_new.addEventListener("click", function() {
    
    if (document.getElementById("add-sidebar").style.display == "none") {
        document.getElementById("add-sidebar").style.display = "flex";
    } else {
        document.getElementById("add-sidebar").style.display = "none"
    };
})

function Book(title, year, id) {
    this.title = title;
    this.year = year;
    this.id = id;
    this.read = false;
};

Book.prototype.readUpdate = function() {

    if (this.read == false) {
        this.read = true;
    } else {
        this.read = false;
    }
    
};

Book.prototype.toString = function() {
    let read_book = "No";
    if (this.read == true) {
        read_book = "Yes";
    } else {
        read_book = "No";
    }


    let i = "Title: " + this.title + "<br>" + "Year: " + this.year + "<br>" + "Read: " + read_book + "<br>" + "ID: " + this.id;
    return i;
};

//appends a book to the library array
function addBookToLibrary(title, year) {
    const id = self.crypto.randomUUID();
    const book = new Book(title, year, id);
    myLibrary.push(book);
};

//Resets and adds books to DOM with a delete button
function displayBooks() {
    while (books_container.firstChild) {
        books_container.removeChild(books_container.firstChild);
    };

    
    for (let i = 0; i < myLibrary.length; i++) {
        let div = document.createElement("div");
        let text = document.createElement("div");
        let buttons = document.createElement("div");
        text.innerHTML = myLibrary[i].toString();
        

        let delButton = document.createElement("button");
        delButton.innerHTML = "delete";

        let readButton = document.createElement("button");
        readButton.innerHTML = "Read"
        //appends children and adds classes/id's
        div.classList.add("book");
        text.classList.add("book-text");
        buttons.classList.add("book-buttons");
        delButton.classList.add('body-buttons');
        readButton.classList.add('body-buttons');

        buttons.appendChild(delButton);
        buttons.appendChild(readButton);
        div.appendChild(text);
        div.appendChild(buttons);

        
        
        div.setAttribute("id", (myLibrary[i].title));
        books_container.appendChild(div);
        
        //Allows the button to delete the current book
        delButton.addEventListener("click", function() {
            books_container.removeChild(div);

            
            myLibrary = myLibrary.slice((i+1));
            console.log("book deleted");
            console.log(myLibrary)
        });

        //Allows the button to change the read status
        readButton.addEventListener("click", function() {
            myLibrary[i].readUpdate();
            text.innerHTML = myLibrary[i].toString();
        });


    };
};

//Listens for form to be completed
submit_form.addEventListener("click", function() {
    event.preventDefault();
    let title = document.getElementById("title").value;
    let year = document.getElementById("year").value;
    addBookToLibrary(title, year);
    displayBooks();
});

displayBooks();
