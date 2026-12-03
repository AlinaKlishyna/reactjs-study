import React from "react"
import Header from "./components/Header"
import Btn from "./Btn"
import ModeToggler from "./components/ModeToggler"

const asideStyle = {
    background: "lightpink",
    width: "calc(20% - 10px)",
    marginLeft: "10px",
}

class App extends React.Component {
    helpText = "Help text"
    render() {
        return (
            <div className="app" style={asideStyle}>
                <Header title="Шапка сайта" name="" />
                <h1>{this.helpText}</h1>
                <input placeholder={this.helpText}
                    onClick={this.inputClick} onMouseEnter={this.mouseOver} />
                <p>{this.helpText === "Help text" ? "Yes" : "No"}</p>
                <ModeToggler />
            </div>
        )
    }
    inputClick() { console.log("Clicked") }
    mouseOver() { console.log("Mouse Over") }
}

export default App;
