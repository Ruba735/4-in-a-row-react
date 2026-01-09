export function createEmptyBoard(rows = 6, cols = 7) {
    return Array.from({ length: rows }, () => Array(cols).fill(null));
}

export function dropToken(board, col, player) {
    const rows = board.length;
    const cols = board[0].length;

    if (col < 0 || col >= cols) return null;
    if (board[0][col] !== null) return null;

    const newBoard = board.map((r) => r.slice());

    for (let r = rows - 1; r >= 0; r--) {
        if (newBoard[r][col] === null) {
            newBoard[r][col] = player;
            return { board: newBoard, row: r, col };
        }
    }
    return null;
}

function inBounds(board, r, c) {
    return r >= 0 && r < board.length && c >= 0 && c < board[0].length;
}

export function checkWinner(board) {
    const dirs = [
        { dr: 0, dc: 1 },
        { dr: 1, dc: 0 },
        { dr: 1, dc: 1 },
        { dr: 1, dc: -1 },
    ];

    for (let r = 0; r < board.length; r++) {
        for (let c = 0; c < board[0].length; c++) {
            const p = board[r][c];
            if (p === null) continue;

            for (const { dr, dc } of dirs) {
                const line = [[r, c]];
                for (let k = 1; k < 4; k++) {
                    const rr = r + dr * k;
                    const cc = c + dc * k;
                    if (!inBounds(board, rr, cc)) break;
                    if (board[rr][cc] !== p) break;
                    line.push([rr, cc]);
                }
                if (line.length === 4) return { winner: p, line };
            }
        }
    }
    return null;
}