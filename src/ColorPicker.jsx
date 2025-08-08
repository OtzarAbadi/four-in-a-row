import React from "react";

const colors = [
    "#F28B82",
    "#AECBFA",
    "#B8D9B0",
    "#D7AEFB",
    "#FFD6A5",
    "#E6C9A8",
    "#C8E6C9",
    "#B3E5FC",
    "#E1BEE7",
];

class ColorPicker extends React.Component {
    render() {
        const { onSelect, selectedColors } = this.props;

        return (
            <div className="color-picker">
                <h3>Select Player Colors</h3>
                {[1, 2].map((player) => (
                    <div key={player}>
                        <p>Player {player}:</p>
                        <div className="color-options">
                            {colors.map((color) => (
                                <button
                                    key={color}
                                    className="color-btn"
                                    style={{
                                        backgroundColor: color,
                                        border:
                                            selectedColors[player] === color ? "3px solid black" : "",
                                    }}
                                    onClick={() => onSelect(player, color)}
                                    disabled={
                                        Object.values(selectedColors).includes(color) &&
                                        selectedColors[player] !== color
                                    }
                                ></button>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        );
    } 
}

export default ColorPicker;
