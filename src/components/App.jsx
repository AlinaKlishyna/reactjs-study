import React from "react"
import { useEffect } from "react"
import Header from "./Header"
import ModeToggler from "./ModeToggler"
import Greeting from "./Greeting"
import InputComponent from "./InputComponent"
import RegisterForm from "./RegisterForm"
import TextInputWithFocusButton from "./TextInputFocusButton"
import User from "./User"
import Fruits from "./Fruit";
import FruitsCounter from "./FruitCounter";

function AppHighlight({ appRef, active }) {
    useEffect(() => {
        if (!active) {
            return
        }

        const app = appRef.current
        app.classList.add("highlighted")

        return () => app.classList.remove("highlighted")
    }, [active, appRef])

    return null
}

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
            isHighlighted: false,
            fruits: [
                { fruitName: 'apple', id: 1 },
                { fruitName: 'apple', id: 2 },
                { fruitName: 'plum', id: 3 },
            ],
        }
        this.appRef = React.createRef()

        this.inputClick = this.inputClick.bind(this)
    }

    componentDidUpdate(prevProp) {
        if (this.state.helpText !== "Help")
            console.log("Some")
    }

    componentDidMount() {
        this.setState({ isHighlighted: true })
    }

    render() {
        return (
            <div className="app" ref={this.appRef}>

                <AppHighlight appRef={this.appRef} active={this.state.isHighlighted} />

                <Header title="Site Header" name="" />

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

                <InputComponent />

                <RegisterForm />

                <TextInputWithFocusButton />

                <main>
                    <User />
                </main>

                <aside style={asideStyle}></aside>

                <div className="Fruit">
                    <h1>Where should the state go?</h1>
                    <Fruits fruits={this.state.fruits} />
                    <FruitsCounter fruits={this.state.fruits} />
                </div>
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
