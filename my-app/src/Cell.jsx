function Cell({ value, isWin, isLast, moveId }) {

    const color =
        value === 1 ? "#ef4444" : value === 2 ? "#facc15" : "transparent";

    return (
        <div
            style={{
                width: 52,
                height: 52,
                borderRadius: 14,
                background: "rgba(255,255,255,0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",

                border: isWin
                    ? "4px solid #22c55e"
                    : "1px solid rgba(255,255,255,0.12)",
                boxShadow: isWin
                    ? "0 0 28px rgba(34,197,94,0.95), 0 0 8px rgba(255,255,255,0.35)"
                    : "none",
                transform: isWin ? "scale(1.03)" : "scale(1)",

                overflow: "hidden",
                transition: "0.25s",
            }}
        >
            <div
                key={isLast ? moveId : "static"}
                style={{
                    width: "78%",
                    height: "78%",
                    borderRadius: "50%",
                    background: color,

                    animation: isLast ? "drop 350ms ease-out" : "none",

                    boxShadow:
                        value === null
                            ? "inset 0 0 0 2px rgba(255,255,255,0.10)"
                            : "inset 0 0 0 2px rgba(255,255,255,0.16), 0 10px 18px rgba(0,0,0,0.35)",
                }}
            />
        </div>
    );
}
export default Cell