const gamesGrid = document.getElementById("games-grid");
const searchInput = document.getElementById("search-input");
const saleFilter = document.getElementById("sale-filter");
const resultsCount = document.getElementById("results-count");
const cheapestGameText = document.getElementById("cheapest-game");
const emptyState = document.getElementById("empty-state");

function formatRand(amount) {
  return `R${amount.toFixed(2)}`;
}

function createGameCard(game) {
  const onSale = game.salePrice < game.normalPrice;
  const card = document.createElement("article");
  card.className = "game-card";

  const top = document.createElement("div");
  top.className = "card-top";

  const store = document.createElement("span");
  store.className = "store";
  store.textContent = game.store;
  top.appendChild(store);

  if (onSale) {
    const tag = document.createElement("span");
    tag.className = "sale-tag";
    tag.textContent = "ON SALE";
    top.appendChild(tag);
  }

  const title = document.createElement("h2");
  title.textContent = game.title;

  const priceRow = document.createElement("div");
  priceRow.className = "price-row";

  const salePrice = document.createElement("span");
  salePrice.className = "sale-price";
  salePrice.textContent = formatRand(game.salePrice);
  priceRow.appendChild(salePrice);

  const normalPrice = document.createElement("span");
  normalPrice.className = `normal-price${onSale ? " crossed" : ""}`;
  normalPrice.textContent = onSale ? `Was ${formatRand(game.normalPrice)}` : "Regular price";
  priceRow.appendChild(normalPrice);

  card.append(top, title, priceRow);

  if (onSale) {
    const discount = document.createElement("p");
    discount.className = "discount";
    discount.textContent = `${calculateDiscount(game).toFixed(0)}% discount`;
    card.appendChild(discount);
  }

  return card;
}

function renderGames() {
  let visibleGames = searchGames(games, searchInput.value);

  if (saleFilter.value === "sale") {
    visibleGames = getGamesOnSale(visibleGames);
  }

  gamesGrid.replaceChildren(...visibleGames.map(createGameCard));
  resultsCount.textContent = `Showing ${visibleGames.length} of ${games.length} games`;

  const cheapest = findCheapestGame(games);
  cheapestGameText.textContent = cheapest
    ? `Lowest listed sale price: ${cheapest.title} (${formatRand(cheapest.salePrice)})`
    : "";

  emptyState.hidden = visibleGames.length !== 0;
}

searchInput.addEventListener("input", renderGames);
saleFilter.addEventListener("change", renderGames);
renderGames();
