import "../style/modal.css";

export default function Modal({ score, status, restart, bestScore }) {
  bestScore(score);
  localStorage.setItem("BESTSCORE", score);

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        {status === "won" ? (
          <div className="modal-content won">
            <h1>You Won! 🎉</h1>
            <p className="modal-score">Score: {score}</p>
            <p>Your Memory is quite sharp 😉</p>
          </div>
        ) : (
          <div className="modal-content lost">
            <h1>You Lost! 💥</h1>
            <p className="modal-score">Score: {score}</p>
            <p>Don't sweat it. Give it another shot!</p>
          </div>
        )}

        <button className="restart-btn" onClick={restart}>
          Play Again
        </button>
      </div>
    </div>
  );
}
