import { useMemo, useState } from "react";

const COLOR_OPTIONS = [
    { name: "Red", value: "#dc2626" },
    { name: "Yellow", value: "#facc15" },
    { name: "Blue", value: "#2563eb" },
    { name: "Green", value: "#16a34a" },
    { name: "Purple", value: "#7c3aed" },
    { name: "Orange", value: "#f97316" },
];

 function SetupScreen({ onStart }) {
    const [rows, setRows] = useState(6);
    const [cols, setCols] = useState(7);
    const [mode, setMode] = useState("human");
    const [p1Color, setP1Color] = useState("#dc2626");
    const [p2Color, setP2Color] = useState("#facc15");

    const p1Options = useMemo(
        () => COLOR_OPTIONS.filter((c) => c.value !== p2Color),
        [p2Color]
    );
    const p2Options = useMemo(
        () => COLOR_OPTIONS.filter((c) => c.value !== p1Color),
        [p1Color]
    );

    const validSize = rows >= 4 && rows <= 12 && cols >= 4 && cols <= 12;

    return (
        <div className="page">
            <div className="topbar">
                <div>
                    <div className="title">4 in a Row</div>
                    <div className="subtitle">Setup Screen</div>
                </div>
            </div>

            <div className="card">
                <h2 style={{ margin: 0, marginBottom: 8 }}>
                    Game Features (Implemented Add-ons)
                </h2>
                <ul style={{ margin: 0, paddingInlineStart: 18, lineHeight: 1.9 }}>
                    <li>Board size selection before starting the game (4×4 up to 12×12)</li>
                    <li>Player color selection (players cannot choose the same color)</li>
                    <li>Clear visual highlight of the winning four (Winning Line)</li>
                    <li>Reset button to restart the game</li>
                    <li>Play against the computer (waits 3 seconds, then plays a legal random move)</li>
                    <li>Drop animation when a token is placed</li>
                </ul>
            </div>

            <div className="card">
                <h2 style={{ margin: 0, marginBottom: 12 }}>Settings</h2>

                <div className="row2">
                    <label className="label">
                        Game Mode
                        <select value={mode} onChange={(e) => setMode(e.target.value)}>
                            <option value="human">Player vs Player</option>
                            <option value="cpu">Player vs Computer</option>
                        </select>
                    </label>

                    <label className="label">
                        Board Size (Rows × Cols)
                        <div style={{ display: "flex", gap: 8 }}>
                            <input
                                type="number"
                                min={4}
                                max={12}
                                value={rows}
                                onChange={(e) => setRows(Number(e.target.value))}
                                style={{ flex: 1 }}
                            />
                            <input
                                type="number"
                                min={4}
                                max={12}
                                value={cols}
                                onChange={(e) => setCols(Number(e.target.value))}
                                style={{ flex: 1 }}
                            />
                        </div>
                    </label>
                </div>

                <div className="row2" style={{ marginTop: 10 }}>
                    <label className="label">
                        Player 1 Color
                        <select value={p1Color} onChange={(e) => setP1Color(e.target.value)}>
                            {p1Options.map((c) => (
                                <option key={c.value} value={c.value}>
                                    {c.name}
                                </option>
                            ))}
                        </select>
                    </label>

                    <label className="label">
                        Player 2 Color
                        <select value={p2Color} onChange={(e) => setP2Color(e.target.value)}>
                            {p2Options.map((c) => (
                                <option key={c.value} value={c.value}>
                                    {c.name}
                                </option>
                            ))}
                        </select>
                    </label>
                </div>

                {!validSize && (
                    <div style={{ marginTop: 10, color: "#b91c1c", fontWeight: 800 }}>
                        Invalid board size. Please choose values between 4 and 12.
                    </div>
                )}

                <div style={{ marginTop: 14, display: "flex", justifyContent: "center" }}>
                    <button
                        className="btn"
                        disabled={!validSize}
                        onClick={() =>
                            onStart({
                                rows,
                                cols,
                                mode,
                                colors: { p1: p1Color, p2: p2Color },
                            })
                        }
                    >
                        Start Game
                    </button>
                </div>
            </div>
        </div>
    );
}
export default SetupScreen
