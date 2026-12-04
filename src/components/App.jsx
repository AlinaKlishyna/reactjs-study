import React from "react"
import Header from "./Header"
import ModeToggler from "./ModeToggler"
import Greeting from "./Greeting"

const asideStyle = {
    background: "lightpink",
    width: "calc(20% - 10px)",
    marginLeft: "10px",
}

class App extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            helpText: "Help text",
            userData: "",
            word: "Hey",
        }

        this.inputClick = this.inputClick.bind(this)
    }



    render() {
        return (
            <div className="app" style={asideStyle}>
                <Header title="Шапка сайта" name="" />
                <h1>{this.state.helpText}</h1>
                <h2>{this.state.userData}</h2>
                <input placeholder={this.state.helpText}
                    onChange={event => this.setState({ userData: event.target.value })}
                    onClick={this.inputClick} onMouseEnter={this.mouseOver} />
                <p>{this.state.helpText === "Help text" ? "Yes" : "No"}</p>
                <ModeToggler />

                <Greeting
                    word={this.state.word}
                    onChangeWord={newWord => this.setState({ word: newWord })}
                />
            </div>
        )
    }

    app() {
        const [word, setWord] = React.useState('Hey')
        return (
            <div>
                <Header message={word + " World!"} />
            </div>
        )
    }

    inputClick() {
        this.setState({ helpText: "Changed" })
        console.log("Clicked")
    }

    mouseOver() { console.log("Mouse Over") }
}

export default App;
