import React from "react";

class Cell extends React.Component {
    render() {
        return (
            <div className="cell" onClick={this.props.onClick}>
                {this.props.value && (
                    <div
                        className="disc"
                        style={{ backgroundColor: this.props.color }}
                    ></div>
                )}
            </div>
        );
    }
}

export default Cell;
