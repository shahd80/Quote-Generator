var quotes = [
  {
    quote:
      "Resentment is like drinking poison and waiting for your enemies to die.",
    author: "Nelson Mandela",
  },

  {
    quote:
      "It's not what happens to you, but how you react to it that matters.",
    author: "Epictetus",
  },

  {
    quote: "Do not take life too seriously. You will not get out alive.",
    author: "Elbert Hubbard",
  },

  {
    quote: "You miss 100% of the shots you don't take.",
    author: "Wayne Gretzky",
  },

  { quote: "The best revenge is massive success.", author: "Frank Sinatra" },

  {
    quote: "Be yourself; everyone else is already taken.",
    author: "Oscar Wilde",
  },

  {
    quote: "You only live once, but if you do it right, once is enough.",
    author: "Mae West",
  },

  {
    quote:
      "Good friends, good books, and a sleepy conscience: this is the ideal life.",
    author: "Mark Twain",
  },

  {
    quote: "I have not failed. I've just found 10,000 ways that won't work.",
    author: "Thomas A. Edison",
  },
];
let previousIndex = -1;

function displayQuote() {
  let randomindex;
  do {
    randomindex = Math.floor(Math.random() * quotes.length);
  } while (randomindex === previousIndex && quotes.length > 1);

  previousIndex = randomindex;

  var textquote = quotes[randomindex].quote;
  var authorquote = quotes[randomindex].author;

  const quoteContainer = document.getElementById("new-quote");
  quoteContainer.innerHTML = `
            <div class="cloud animate__animated animate__fadeInUp">
            <span class="shadow"></span>
            <p class="quote-text py-3">"${textquote}"</p>
            <p class="author-text">— ${authorquote}</p>
            </div>
  `;
}
