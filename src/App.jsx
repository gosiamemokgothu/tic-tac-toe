import { useReducer } from "react";
import "./App.css";

const initialState = {
  history: [Array(9).fill(null)],
  currentMove: 0,
};

function calculateWinner(board) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (const [a, b, c] of lines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }

  return null;
}

function gameReducer(state, action) {
  switch (action.type) {
    case "PLAY": {
      const board = state.history[state.currentMove];

      if (board[action.index] || calculateWinner(board)) {
        return state;
      }

      const nextBoard = [...board];
      nextBoard[action.index] = state.currentMove % 2 === 0 ? "X" : "O";

      const history = [
        ...state.history.slice(0, state.currentMove + 1),
        nextBoard,
      ];

      return {
        history,
        currentMove: history.length - 1,
      };
    }

    case "RESTART":
      return initialState;

    case "JUMP":
      return {
        ...state,
        currentMove: action.move,
      };

    default:
      return state;
  }
}

function App() {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  const board = state.history[state.currentMove];
  const winner = calculateWinner(board);
  const isDraw = !winner && board.every(Boolean);
  const currentPlayer = state.currentMove % 2 === 0 ? "X" : "O";

  let status = `Next Player: ${currentPlayer}`;

  if (winner) {
    status = `Winner: ${winner}`;
  } else if (isDraw) {
    status = "Draw!";
  }

  return (
    <main className="game-container">
      <h1>Tic-Tac-Toe</h1>
      <p className="subtitle">Challenge a friend and make your move.</p>

      <div className="game-status" aria-live="polite">
        {status}
      </div>

      <div className="board">
        {board.map((square, index) => (
          <button
            key={index}
            className={`square ${square === "X" ? "x" : square === "O" ? "o" : ""}`}
            onClick={() => dispatch({ type: "PLAY", index })}
            disabled={Boolean(square || winner || isDraw)}
            aria-label={`Square ${index + 1}: ${square || "empty"}`}
          >
            {square}
          </button>
        ))}
      </div>

      <button
        className="restart-button"
        onClick={() => dispatch({ type: "RESTART" })}
      >
        Restart Game
      </button>

      <section className="history">
        <h2>Move History</h2>

        {state.history.map((_, move) => (
          <button
            key={move}
            className={`history-button ${move === state.currentMove ? "active" : ""}`}
            onClick={() => dispatch({ type: "JUMP", move })}
          >
            {move === 0 ? "Game Start" : `Go to Move ${move}`}
          </button>
        ))}
      </section>
    </main>
  );
}

export default App;
