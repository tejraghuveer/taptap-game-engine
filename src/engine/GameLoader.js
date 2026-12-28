// GameLoader.js
//
// Vanilla JS loader for the games that actually exist in this repo.
// The old version was a React component importing AdventureGame,
// PuzzleGame and ShooterGame from ./components/, but those files
// were never added, so it could not run. The working game here is
// the grid game started from src/index.js (config gameType: "grid").

export function loadGame(gameType, root, startGridGame) {
  if (gameType === "grid" && typeof startGridGame === "function") {
    startGridGame();
    return true;
  }

  root.innerHTML = "";
  const message = document.createElement("div");
  message.className = "game-not-found";
  message.innerText =
    'Game type "' + gameType + '" is not available yet. Try "grid".';
  root.appendChild(message);
  return false;
}

export default loadGame;
