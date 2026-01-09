import { useState } from "react";
import SetupScreen from "./SetupScreen";
import Game from "./Game";
import "./styles.css";


function App() {
    const [screen, setScreen] = useState("setup");

    return (
        <div>
            {screen === "setup" ? (
                <SetupScreen onStart={() => setScreen("game")} />
            ) : (
                <Game />
            )}
        </div>
    );
}

export default App;
