export default function Modal({ status, restart }) {
  return (
    <div className="modal-container">
      {status === "won" ? (
        <>
          <div>
            <h1>You Won!</h1>
            <p>Your Memory is quite sharp 😉</p>
          </div>
        </>
      ) : (
        <>
          <div>
            <h1>You Lost!</h1>
            <p>Try again</p>
          </div>
        </>
      )}
      <button className="restart-btn" onClick={restart}>
        Restart
      </button>
    </div>
  );
}
