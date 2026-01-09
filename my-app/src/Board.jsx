import Cell from "./Cell.jsx";

function Board({ board, onDrop, disabled, winningLine, lastMove, moveId }) {
    const rows = board.length;
    const cols = board[0].length;

    const winSet = new Set((winningLine || []).map(([r, c]) => `${r},${c}`));

    return (
        <div>
            <div className="board-buttons">
                {Array.from({ length: cols }).map((_, c) => (
                    <button
                        key={c}
                        className="btn"
                        disabled={disabled}
                        onClick={() => onDrop(c)}
                        title={`Drop in column ${c + 1}`}
                    >
                        {c + 1}
                    </button>
                ))}
            </div>

            <div
                className="board"
                style={{
                    gridTemplateColumns: `repeat(${cols}, 60px)`,
                }}
            >
                {board.map((row, r) =>
                    row.map((value, c) => (
                        <Cell
                            key={`${r}-${c}`}
                            value={value}
                            isWin={winSet.has(`${r},${c}`)}
                            isLast={!!lastMove && lastMove.row === r && lastMove.col === c}
                            moveId={moveId}
                        />
                    ))
                )}
            </div>

            <div style={{ textAlign: "center", marginTop: 10, opacity: 0.75 }}>
                Size: {rows} × {cols}
            </div>
        </div>
    );
}
export default Board