const bookList = document.getElementById('bookList');
const addBookBtn = document.getElementById('addBookBtn');
const modal = document.getElementById('addBookModal');
const closeBtn = document.querySelector('.close');
const bookForm = document.getElementById('bookForm');
const bookType = document.getElementById('bookType');
const fileSizeGroup = document.getElementById('fileSizeGroup');

let books = JSON.parse(localStorage.getItem('libraryBooks')) || [
  {
    id: 1,
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    type: "physical",
    status: "Available"
  },
  {
    id: 2,
    title: "1984",
    author: "George Orwell",
    type: "physical",
    status: "Available"
  },
  {
    id: 3,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    type: "physical",
    status: "Available"
  },
  {
    id: 4,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    type: "physical",
    status: "Available"
  },
  {
    id: 5,
    title: "The Digital Age",
    author: "Mark Stevenson",
    type: "ebook",
    fileSize: 3.5,
    status: "Available"
  },
  {
    id: 6,
    title: "Programming Basics",
    author: "John Smith",
    type: "ebook",
    fileSize: 8.2,
    status: "Available"
  },
  {
    id: 7,
    title: "Artificial Intelligence",
    author: "Alan Turing",
    type: "ebook",
    fileSize: 5.7,
    status: "Available"
  }
];

renderBooks();

// Modal handlers
addBookBtn.onclick = () => modal.style.display = 'block';
closeBtn.onclick = () => modal.style.display = 'none';
window.onclick = (e) => {
  if (e.target === modal) modal.style.display = 'none';
};

bookType.onchange = () => {
  fileSizeGroup.style.display = bookType.value === 'ebook' ? 'block' : 'none';
};

bookForm.onsubmit = (e) => {
  e.preventDefault();
  const newBook = {
    id: Date.now(),
    title: document.getElementById('bookTitle').value,
    author: document.getElementById('bookAuthor').value,
    type: bookType.value,
    status: "Available"
  };
  if (newBook.type === 'ebook') {
    newBook.fileSize = parseFloat(document.getElementById('fileSize').value) || 0;
  }
  books.push(newBook);
  saveBooks();
  renderBooks();
  bookForm.reset();
  fileSizeGroup.style.display = 'none';
  modal.style.display = 'none';
};

function renderBooks() {
  bookList.innerHTML = '';
  books.forEach(book => {
    const card = document.createElement('div');
    card.className = 'book-card';
    
    const isEbook = book.type === 'ebook';
    const isBorrowed = book.status === 'Borrowed';
    
    card.innerHTML = `
      <h3>${book.title}</h3>
      <p>Author: ${book.author}</p>
      ${isEbook ? `<p>File Size: ${book.fileSize} MB</p>` : ''}
      <p>Status: <span class="status ${isBorrowed ? 'borrowed' : 'available'}">${book.status}</span></p>
      <div class="book-actions">
        <button class="${isEbook ? 'btn-download' : 'btn-borrow'} ${isBorrowed ? 'btn-return' : ''}" 
                onclick="handleAction(${book.id})">
          ${isBorrowed ? 'Return' : isEbook ? 'Download' : 'Borrow'}
        </button>
        <button class="btn-remove" onclick="removeBook(${book.id})">Remove</button>
      </div>
    `;
    bookList.appendChild(card);
  });
}

function handleAction(id) {
  const book = books.find(b => b.id === id);
  if (!book) return;
  
  if (book.status === 'Available') {
    book.status = 'Borrowed';
    if (book.type === 'ebook') {
      alert(`Downloading "${book.title}"...`);
      // For demo: immediately mark as returned since it's a download
      setTimeout(() => {
        book.status = 'Available';
        saveBooks();
        renderBooks();
      }, 500);
    }
  } else {
    book.status = 'Available';
  }
  saveBooks();
  renderBooks();
}

function removeBook(id) {
  books = books.filter(b => b.id !== id);
  saveBooks();
  renderBooks();
}

function saveBooks() {
  localStorage.setItem('libraryBooks', JSON.stringify(books));
}