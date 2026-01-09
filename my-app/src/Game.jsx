import { useEffect, useRef, useState } from "react";
import Board from "./Board.jsx";
import { checkWinner, createEmptyBoard, dropToken } from "./gameLogic.js";

function Game() {
    const [board, setBoard] = useState(() => createEmptyBoard(6, 7));
    const [turn, setTurn] = useState(1);
    const [winner, setWinner] = useState(null);
    const [status, setStatus] = useState("Start playing! Click a column.");
    const [winningLine, setWinningLine] = useState([]);
    const [lastMove, setLastMove] = useState(null);
    const [moveId, setMoveId] = useState(0);
    const [cpuMode, setCpuMode] = useState(false);

    const boardRef = useRef(board);
    const turnRef = useRef(turn);
    const winnerRef = useRef(winner);
    const cpuTimeoutRef = useRef(null);

    useEffect(() => { boardRef.current = board; }, [board]);
    useEffect(() => { turnRef.current = turn; }, [turn]);
    useEffect(() => { winnerRef.current = winner; }, [winner]);

    function finishMove(nextBoard) {
        const win = checkWinner(nextBoard);
        if (win) {
            setWinner(win.winner);
            setWinningLine(win.line || []);
            setStatus(`🎉 Player ${win.winner} wins!`);
            return true;
        }
        return false;
    }

    function handleDrop(col) {
        if (winnerRef.current !== null) return;
        if (cpuMode && turnRef.current === 2) return;

        const dropped = dropToken(boardRef.current, col, turnRef.current);
        if (!dropped) {
            setStatus("Column is full! Choose another column.");
            return;
        }

        setBoard(dropped.board);
        setLastMove({ row: dropped.row, col: dropped.col });
        setMoveId((m) => m + 1);

        if (finishMove(dropped.board)) return;

        const next = turnRef.current === 1 ? 2 : 1;
        setTurn(next);
        setStatus(cpuMode && next === 2 ? "Computer's turn" : `Player ${next}'s turn`);
    }

    function cpuPlay() {
        if (!cpuMode) return;
        if (winnerRef.current !== null) return;
        if (turnRef.current !== 2) return;

        const b = boardRef.current;
        const cols = b[0].length;

        const legal = [];
        for (let c = 0; c < cols; c++) {
            if (b[0][c] === null) legal.push(c);
        }
        if (legal.length === 0) return;

        const col = legal[Math.floor(Math.random() * legal.length)];
        const dropped = dropToken(b, col, 2);
        if (!dropped) return;

        setBoard(dropped.board);
        setLastMove({ row: dropped.row, col: dropped.col });
        setMoveId((m) => m + 1);

        if (finishMove(dropped.board)) return;

        setTurn(1);
        setStatus("Player 1's turn");
    }

    useEffect(() => {
        if (!cpuMode) return;
        if (winner !== null) return;
        if (turn !== 2) return;

        setStatus("🤖 Computer is thinking...");

        if (cpuTimeoutRef.current) clearTimeout(cpuTimeoutRef.current);
        cpuTimeoutRef.current = setTimeout(cpuPlay, 3000);

        return () => {
            if (cpuTimeoutRef.current) clearTimeout(cpuTimeoutRef.current);
            cpuTimeoutRef.current = null;
        };
    }, [cpuMode, turn, winner]);

    function reset() {
        setBoard(createEmptyBoard(6, 7));
        setTurn(1);
        setWinner(null);
        setStatus("Game reset. Player 1's turn.");
        setWinningLine([]);
        setLastMove(null);
        setMoveId(0);

        if (cpuTimeoutRef.current) clearTimeout(cpuTimeoutRef.current);
        cpuTimeoutRef.current = null;
    }

    const modeLabel = cpuMode ? "Player vs Computer" : "Player vs Player";
    const currentPlayer = cpuMode && turn === 2 ? "Computer" : `Player ${turn}`;

    return (
        <div className="page">
            <div className="topbar">
                <div>
                    <div className="title">4 in a Row</div>
                    <div className="subtitle">
                        Mode: <b>{modeLabel}</b>
                    </div>
                </div>

                <div className="top-actions">
                    <button
                        className="btn"
                        onClick={() => {
                            setCpuMode((m) => !m);
                            reset();
                        }}
                    >
                        {cpuMode ? "Disable Computer" : "Enable Computer"}
                    </button>

                    <button className="btn" onClick={reset}>
                        Reset
                    </button>
                </div>
            </div>

            <div className="panel">
                <div className="info">
                    <div>
                        Current turn: <b>{currentPlayer}</b>
                    </div>
                    <div style={{ opacity: 0.8 }}>
                        {winner !== null ? "Game over" : "Click a column to drop a token"}
                    </div>
                </div>

                <div className="status">{status}</div>
            </div>

            <div className="board-card">
                <Board
                    board={board}
                    onDrop={handleDrop}
                    disabled={winner !== null || (cpuMode && turn === 2)}
                    winningLine={winningLine}
                    lastMove={lastMove}
                    moveId={moveId}
                />
            </div>
        </div>
    );
}

export default Game