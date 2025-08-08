import React from "react";
import Board from "./Board";
import ColorPicker from "./ColorPicker";

const ROWS = 6;
const COLS = 7;

class Game extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            board: this.createEmptyBoard(),
            currentPlayer: 1,
            colors: { 1: "", 2: "" },
            winner: null,
            timeLeft: 10,
            gameStarted: false,
        };
        this.timer = null;
    }

    componentWillUnmount() {
        clearInterval(this.timer);
    }

    createEmptyBoard = () => {
        return Array(ROWS)
            .fill(null)
            .map(() => Array(COLS).fill(null));
    };

    handleColorSelect = (player, color) => {
        const newColors = { ...this.state.colors, [player]: color };
        const values = Object.values(newColors);

        if (values[0] && values[1] && values[0] === values[1]) return;

        this.setState({ colors: newColors }, () => {
            if (this.state.colors[1] && this.state.colors[2]) {
                this.setState({ gameStarted: true }, this.startTimer);
            }
        });
    };

    startTimer = () => {
        clearInterval(this.timer);
        this.setState({ timeLeft: 10 });
        this.timer = setInterval(() => {
            this.setState(
                (prev) => ({ timeLeft: prev.timeLeft - 1 }),
                () => {
                    if (this.state.timeLeft === 0) {
                        this.switchPlayer();
                    }
                }
            );
        }, 1000);
    };

    stopTimer = () => {
        clearInterval(this.timer);
    };

    switchPlayer = () => {
        this.setState(
            (prev) => ({
                currentPlayer: prev.currentPlayer === 1 ? 2 : 1,
                timeLeft: 10,
            }),
            this.startTimer
        );
    };

    isBoardFull = (board) => {
        return board.every(row => row.every(cell => cell !== null));
    };

    handleColumnClick = (col) => {
        if (this.state.winner || !this.state.gameStarted) return;

        const newBoard = this.state.board.map((row) => [...row]);
        let placed = false;

        for (let row = ROWS - 1; row >= 0; row--) {
            if (!newBoard[row][col]) {
                newBoard[row][col] = this.state.currentPlayer;
                placed = true;
                break;
            }
        }

        if (!placed) return;

        if (this.checkWinner(newBoard, this.state.currentPlayer)) {
            this.stopTimer();
            this.setState({ board: newBoard, winner: this.state.currentPlayer });
            return;
        }

        if (this.isBoardFull(newBoard)) {
            this.stopTimer();
            this.setState({ board: newBoard, winner: "draw" });
            return;
        }

        this.setState({ board: newBoard }, this.switchPlayer);
    };

    checkWinner = (board, player) => {
        const directions = [
            [0, 1],
            [1, 0],
            [1, 1],
            [1, -1],
        ];

        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                if (board[r][c] !== player) continue;

                for (let [dr, dc] of directions) {
                    let count = 1;
                    for (let i = 1; i < 4; i++) {
                        const nr = r + dr * i;
                        const nc = c + dc * i;
                        if (
                            nr >= 0 &&
                            nr < ROWS &&
                            nc >= 0 &&
                            nc < COLS &&
                            board[nr][nc] === player
                        ) {
                            count++;
                        } else {
                            break;
                        }
                    }
                    if (count === 4) return true;
                }
            }
        }

        return false;
    };

    resetGame = () => {
        this.stopTimer();
        this.setState({
            board: this.createEmptyBoard(),
            currentPlayer: 1,
            colors: { 1: "", 2: "" },
            winner: null,
            timeLeft: 10,
            gameStarted: false,
        });
    };

    render() {
        const { board, colors, currentPlayer, winner, timeLeft, gameStarted } =
            this.state;

        return (
            <div>
                {!gameStarted && (
                    <ColorPicker
                        onSelect={this.handleColorSelect}
                        selectedColors={colors}
                    />
                )}

                {gameStarted && !winner && (
                    <>
                        <h2>Current Turn: Player {currentPlayer}</h2>
                        <h3>Time Left: {timeLeft}s</h3>
                    </>
                )}

                {winner && winner !== "draw" && <h2>🎉 Player {winner} Wins!</h2>}
                {winner === "draw" && <h2>The board is full! It's a draw.</h2>}

                <Board
                    board={board}
                    onColumnClick={this.handleColumnClick}
                    colors={colors}
                />

                <button onClick={this.resetGame}>New Game</button>
            </div>
        );
    }
}

export default Game;
