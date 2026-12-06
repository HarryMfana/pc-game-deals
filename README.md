# PC Game Deals

A small, responsive JavaScript web application for browsing the eight PC game deals supplied in the entry assessment. Prices are displayed in South African Rand (ZAR).

## Features

- Displays all eight supplied games, their stores and sale prices.
- Shows an **ON SALE** tag only when `salePrice < normalPrice`.
- Shows the normal price for discounted games and calculates the discount percentage.
- Case-insensitive, partial title search.
- Filter to show only discounted games.
- Identifies the game with the lowest listed sale price.

## Project files

- `index.html` — page structure.
- `style.css` — responsive styling.
- `deals.js` — supplied data and Part A functions.
- `script.js` — page rendering and user interactions.

## Setup and running

1. Download or clone this repository.
2. Open the `pc-game-deals` folder in Visual Studio Code.
3. Open `index.html` in a browser. Alternatively, use the VS Code Live Server extension.
4. No build step, framework, database or API key is required.

## Part A functions

The functions are in `deals.js`:

- `getGamesOnSale(gameList)` returns games whose sale price is lower than their normal price.
- `calculateDiscount(game)` returns the discount percentage. It returns `0` when the game is not discounted or its normal price is not positive.
- `findCheapestGame(gameList)` returns the game with the lowest sale price, or `null` for an empty list.
- `searchGames(gameList, searchTerm)` performs a case-insensitive partial match against game titles. An empty search returns the original list.

You can inspect and test these functions in the browser developer console after opening the page. For example:

```js
getGamesOnSale(games);
calculateDiscount(games[0]);
findCheapestGame(games);
searchGames(games, "HOLLOW");
```

## Assumptions

- The supplied dataset is the source of truth; prices are not fetched live.
- All prices are in South African Rand (ZAR).
- A game is discounted only when its sale price is strictly lower than its normal price.
- The discount percentage is `(normalPrice - salePrice) / normalPrice * 100`.
- Search supports partial title matches and ignores letter case.
- The cheapest game means the lowest `salePrice` in the supplied list, including games not currently discounted.
- The application does not need user accounts, a database or a backend.

## Part D — Development reflection

**Complete this section honestly after you have run and reviewed the project. Replace all square-bracketed notes.**

### Setup

I developed the project using [editor and browser used]. To run it, I opened `index.html` in a browser [or explain if you used Live Server]. No additional dependencies are required.

### Technical choices

I used HTML to structure the page, CSS for the layout and responsive styling, and JavaScript for the data processing and interactive features. I separated the data and functions from the page-rendering code to make the project easier to maintain.

### Obstacles

One challenge I encountered was [describe a real challenge]. I worked through it by [explain what you tried and how you resolved it]. Another thing I had to consider was [describe another real issue, or remove this sentence].

### Resources used

I used [list the documentation, websites, tutorials, AI tools or other resources you actually consulted]. I used these resources to [explain what they helped you understand or solve].

### Time taken

The total time I spent was approximately [insert your actual time], including understanding the brief, coding, testing and writing the documentation.

### What I would do differently

With more time, I would add automated tests, improve accessibility checks and consider integrating a live deals API. I would also [add another improvement you genuinely would make].

### Reflection

This exercise helped me practise breaking a requirement into smaller functions, working with arrays of objects, and connecting JavaScript logic to a web interface. It also reinforced the importance of testing and documenting assumptions.
