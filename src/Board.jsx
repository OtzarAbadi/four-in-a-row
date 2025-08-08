import React from "react";
import Cell from "./Cell";

class Board extends React.Component {
    render() {
        const { board, onColumnClick, colors } = this.props;

        return (
            <div className="board">
                {board.map((row, rowIndex) => (
                    <div className="row" key={rowIndex}>
                        {row.map((cell, colIndex) => (
                            <Cell
                                key={colIndex}
                                value={cell}
                                onClick={() => onColumnClick(colIndex)}
                                color={cell ? colors[cell] : ""}
                            />
                        ))}
                    </div>
                ))}
            </div>
        );
    }
}

export default Board;
