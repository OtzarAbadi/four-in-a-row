import React from "react";
import Game from "./Game";
import "./styles.css";

class App extends React.Component {
    render() {
        return (
            <div className="App">
                <h1>Four in a Row</h1>
                <Game />
            </div>
        );
    }
}

export default App;
