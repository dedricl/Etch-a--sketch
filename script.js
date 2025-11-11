const container = document.querySelector(".container");
const squareDivs = document.querySelectorAll("div");
const resetBoard = document.querySelector(".reset-btn");
const layoutBoard = document.querySelector(".layout-btn");
let layoutGridSquarersSide = 16;

function changeLayoutAndBoard() {
  let amountOfSquarsOnBoard = prompt(
    "Please enter number of squares for new board? "
  );
  amountOfSquarsOnBoard = Number(amountOfSquarsOnBoard);

  if (
    !isNaN(amountOfSquarsOnBoard) &&
    amountOfSquarsOnBoard > 0 &&
    amountOfSquarsOnBoard <= 100
  ) {
    layoutGridSquarersSide = amountOfSquarsOnBoard;
    generateNewGridBoard();
  }
}

function generateNewGridBoard() {
  container.innerHTML = "";
  let squareGridSize = 960 / layoutGridSquarersSide;

  for (let i = 0; i < layoutGridSquarersSide * layoutGridSquarersSide; i++) {
    const squareDiv = document.createElement("div");
    squareDiv.style.backgroundColor = "green";
    squareDiv.style.height = `${squareGridSize}px`;
    squareDiv.style.width = `${squareGridSize}px`;

    container.append(squareDiv);
  }

  squareDivs.forEach((div) => {
    div.addEventListener("mouseover", (event) => {
      event.target.style.backgroundColor = `rgb(${Math.floor(
        Math.random() * 256
      )},${Math.floor(Math.random() * 256)},${Math.floor(
        Math.random() * 256
      )})`;
    });
  });
}

generateNewGridBoard();
resetBoard.addEventListener("click", generateNewGridBoard);
layoutBoard.addEventListener("click", changeLayoutAndBoard);
