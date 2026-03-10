const books = [
  {
    title: "Harry Potter and the Sorcerer's Stone",
    author: "J.K. Rowling",
    desc: "A young wizard embarks on his magical journey at Hogwarts School of Witchcraft and Wizardry."
  },
  {
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    desc: "Bilbo Baggins sets off on an unexpected adventure through Middle-earth."
  },
   {
        title: "Pride and Prejudice",
        author: "Jane Austen",
        desc: "A romantic novel that explores manners, upbringing, and morality in early 19th century England.",
    },
  {
        title: "The Catcher in the Rye",
        author: "J.D. Salinger",
        desc: "A coming-of-age novel following Holden Caulfield’s journey through teenage alienation and rebellion.",
    },

  {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    desc: "A tragic story of Jay Gatsby and his unfulfilled dream of rekindling love with Daisy Buchanan."
  },
   {
    title: "Gone Girl",
    author: "Gillian Flynn",
    desc: "A psychological thriller about a marriage full of lies, secrets, and unexpected twists."
  },
  {
    title: "The Silent Patient",
    author: "Alex Michaelides",
    desc: "A psychological mystery about a woman who stops speaking after a shocking act of violence."
  },
  {
    title: "The Martian",
    author: "Andy Weir",
    desc: "An astronaut stranded on Mars must use his ingenuity and spirit to survive."
  },
  {
    title: "Dune",
    author: "Frank Herbert",
    desc: "A science fiction epic about politics, religion, and power on the desert planet Arrakis."
  },
  {
    title: "Project Hail Mary",
    author: "Andy Weir",
    desc: "A lone astronaut must save humanity from extinction in a gripping space survival story."
  }
];

document.querySelectorAll(".book-card").forEach((card, index) => {
  card.querySelector("h3").textContent = books[index].title;
  card.querySelector(".author").textContent = `Author: ${books[index].author}`;
  card.querySelector(".desc").textContent = books[index].desc;
}
)
const toggleBtn = document.getElementById('theme-toggle');

if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark-mode');
  toggleBtn.textContent = '☀️';
}

toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');

  if (document.body.classList.contains('dark-mode')) {
    toggleBtn.textContent = '☀️';
    localStorage.setItem('theme', 'dark');
  } else {
    toggleBtn.textContent = '🌙';
    localStorage.setItem('theme', 'light');
  }
});
