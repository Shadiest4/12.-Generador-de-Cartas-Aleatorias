const cardNumber = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
const suit = ["Diamonds", "Spades", "Hearts", "Clubs"];

function getSuiteClass(s) {
  switch (s) {
    case "Diamonds": return "suit-diamonds";
    case "Spades":   return "suit-spades";
    case "Hearts":   return "suit-hearts";
    case "Clubs":    return "suit-clubs";
  }
}

function dealCard() {
  const randomCard = cardNumber[Math.floor(Math.random() * cardNumber.length)];
  const randomSuit = suit[Math.floor(Math.random() * suit.length)];

  document.getElementById('cardContent').textContent = randomCard;
  const theCard = document.getElementById('theCard');
  theCard.className = "card " + getSuiteClass(randomSuit);
}

window.addEventListener('load', () => {
  dealCard();
  setInterval(dealCard, 7000);
});