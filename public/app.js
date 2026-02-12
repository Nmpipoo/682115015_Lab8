async function loadBooks() {
  try {
    // TODO 13: fetch("/books") and convert to JSON
    const response = await fetch("/books");
    const books = await response.json();

    // TODO 14: render books into #book-list
    const bookListDiv = document.getElementById("book-list");
    bookListDiv.innerHTML = "";

    if (books.length === 0) {
      bookListDiv.innerHTML = "<p>No books yet.</p>";
      return;
    }

    books.forEach((book) => {
      const div = document.createElement("div");
      div.textContent = `${book.bookNo}. ${book.bookName}`;
      bookListDiv.appendChild(div);
    });

  } catch (error) {
    console.error("Error loading books:", error);
  }
}

window.addEventListener("DOMContentLoaded", loadBooks);
