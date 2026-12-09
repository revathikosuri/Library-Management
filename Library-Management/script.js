const API_URL = "http://localhost:3000/books";

async function loadBooks() {
    const list = document.getElementById("bookList");

    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Could not load books");
        const books = await response.json();

        list.innerHTML = "";
        books.forEach((item) => {
            const row = document.createElement("tr");

            [item.book, item.user, item.withdraw, item.due].forEach((value) => {
                const cell = document.createElement("td");
                cell.textContent = value || "";
                row.appendChild(cell);
            });

            list.appendChild(row);
        });
    } catch (error) {
        list.innerHTML = '<tr><td colspan="4">Unable to connect. Start JSON Server and refresh this page.</td></tr>';
        console.error(error);
    }
}

document.getElementById("bookForm").addEventListener("submit", async function (event) {
    event.preventDefault();

    const book = document.getElementById("book").value.trim();
    const user = document.getElementById("user").value.trim();
    const withdraw = document.getElementById("withdraw").value;
    const due = document.getElementById("due").value;

    if (!book || !user || !withdraw || !due) {
        alert("Please fill in all fields.");
        return;
    }

    if (due < withdraw) {
        alert("Due date cannot be earlier than withdrawal date.");
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ book, user, withdraw, due })
        });

        if (!response.ok) throw new Error("Could not save book");

        this.reset();
        alert("Book added successfully!");
        await loadBooks();
    } catch (error) {
        alert("Could not save the book. Make sure JSON Server is running.");
        console.error(error);
    }
});

loadBooks();
