const quotes = [
    {
        text: "Well done is better than well said.",
        author: "Benjamin Franklin"
    },
    {
        text: "Knowledge is power.",
        author: "Francis Bacon"
    },
    {
        text: "Simplicity is the ultimate sophistication.",
        author: "Leonardo da Vinci"
    },
    {
        text: "The only way out is through.",
        author: "Robert Frost"
    },
    {
        text: "The secret of getting ahead is getting started.",
        author: "Mark Twain"
    }
];

let currentIndex = -1;

function showQuote() {
    let newIndex;

    do {
        newIndex = Math.floor(Math.random() * quotes.length);
    } while (newIndex === currentIndex);

    currentIndex = newIndex;

    document.getElementById("quote").textContent =
        "“" + quotes[currentIndex].text + "”";

    document.getElementById("author").textContent =
        "— " + quotes[currentIndex].author;
}

document.getElementById("new-quote")
    .addEventListener("click", showQuote);

showQuote();