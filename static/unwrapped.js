const pick = document.querySelector(".unwrapped-pick__card");
const cards = [...document.querySelectorAll("#unwrapped-films .movie-card")];
const poster = pick.querySelector(".unwrapped-pick__poster");
const title = pick.querySelector(".unwrapped-pick__title");
const link = pick.querySelector(".unwrapped-pick__link");
let currentCard;

function showRandomFilm() {
  const others = cards.filter((card) => card !== currentCard);
  currentCard = others[Math.floor(Math.random() * others.length)];
  const cardPoster = currentCard.querySelector(".movie-poster");
  const filmTitle = currentCard.querySelector(".movie-title").textContent;
  poster.src = cardPoster.src.replace("/t/p/w342/", "/t/p/w500/");
  poster.alt = cardPoster.alt;
  title.textContent = filmTitle;
  link.href = currentCard.querySelector(".movie-link").href;
  link.setAttribute("aria-label", `View ${filmTitle}`);
}

if (cards.length) {
  showRandomFilm();
  pick.querySelector(".unwrapped-pick__another").addEventListener("click", showRandomFilm);
  pick.hidden = false;
}
