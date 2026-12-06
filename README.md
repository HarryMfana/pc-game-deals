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

### Setup

I developed the project using Visual Studio Code (VS Code), HTML, CSS and JavaScript. I used Google Chrome to run and test the application.

To run the project, I opened the project folder in VS Code and opened the index.html file in my browser. Alternatively, I could use the Live Server extension to run the application locally.

No additional dependencies, frameworks or database installations are required.

### Technical choices

I used HTML to structure the page, CSS for the layout and responsive styling, and JavaScript for the data processing and interactive features. I separated the data and functions from the page-rendering code to make the project easier to maintain.

### Obstacles

One challenge I encountered was working with an array of objects and understanding how to use JavaScript array methods such as filter(), reduce() and includes() to process the game information.

I worked through this by breaking the requirements into smaller functions and testing each function separately.

Another consideration was calculating discount percentages correctly and making sure that games with identical normal and sale prices were not incorrectly labelled as being on sale.

I also had to consider case-insensitive searching so that users could search for game titles using uppercase or lowercase letters.

### Resources used

MDN Web Docs: To understand JavaScript array methods, HTML elements and CSS properties.

Google Search: To research programming concepts and troubleshoot problems.

Visual Studio Code: As my development environment.

Google Chrome Developer Tools: To inspect and test the application.

ChatGPT: As a learning and guidance tool to understand the requirements, explore possible solutions and troubleshoot programming concepts.

These resources helped me understand the implementation rather than simply focusing on completing the requirements.

### Time taken

The total time I spent was approximately [4 hours], including understanding the brief, coding, testing and writing the documentation.

### What I would do differently

If I had more time, I would improve the application by adding automated tests to verify the JavaScript functions and handle more edge cases.

I would also consider integrating the CheapShark API to retrieve real-time game deals instead of relying only on the supplied dataset.

Other improvements would include adding sorting options based on price and discount percentage, improving the user interface and providing more detailed game information.

### Reflection

This exercise helped me practise breaking a requirement into smaller functions, working with arrays of objects, and connecting JavaScript logic to a web interface. It also reinforced the importance of testing and documenting assumptions.
