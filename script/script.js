let library = [];
let running = true;

// Add Movie
function addBook() {
  const title = prompt("Enter movie title:");
  const author = prompt("Enter director name:");
  const isRead = prompt("Have you watched it? (yes/no)");

  const book = {
    title: title,
    author: author,
    isRead: isRead.toLowerCase() === "yes"
  };

  library.push(book);
  alert("Movie added!");
}

// List Movies
function listBooks() {
  if (library.length === 0) {
    console.log("No movies in the list.");
    return;
  }

  for (let i = 0; i < library.length; i++) {
    console.log(
      (i + 1) + ". " +
      library[i].title + " - " +
      library[i].author + " - " +
      (library[i].isRead ? "Watched" : "Not Watched")
    );
  }
}

// Mark as Watched
function markAsRead(title) {
  let found = false;

  for (let i = 0; i < library.length; i++) {
    if (library[i].title.toLowerCase() === title.toLowerCase()) {
      library[i].isRead = true;
      found = true;
      alert(title + " marked as watched!");
      break;
    }
  }

  if (!found) {
    alert("Movie not found.");
  }
}

// Menu
while (running) {
  const choice = prompt(
    "Movie Tracker\n" +
    "1. Add Movie\n" +
    "2. List Movies\n" +
    "3. Mark Movie as Watched\n" +
    "4. Exit\n\n" +
    "Enter your choice:"
  );

  switch (choice) {
    case "1":
      addBook();
      break;

    case "2":
      listBooks();
      break;

    case "3":
      const title = prompt("Enter movie title:");
      markAsRead(title);
      break;

    case "4":
      running = false;
      alert("Goodbye!");
      break;

    default:
      alert("Invalid choice.");
  }
}
