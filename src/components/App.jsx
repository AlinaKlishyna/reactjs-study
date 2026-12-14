import React from "react"
import { useEffect } from "react"
import Header from "./Header"
import Nav from "./Nav"
import ModeToggler from "./ModeToggler"
import Greeting from "./Greeting"
import InputComponent from "./InputComponent"
import TextInputWithFocusButton from "./TextInputFocusButton"
import Users from "./User/Users"
import Fruits from "./Fruit";
import FruitsCounter from "./FruitCounter";
import AddUser from "./User/AddUser"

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
            users: [
                {
                    id: 1,
                    firstname: 'Bob',
                    lastname: 'Marley',
                    bio: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit',
                    age: 40,
                    isHappy: true,
                    editForm: false
                },
                {
                    id: 2,
                    firstname: 'John',
                    lastname: 'Doe',
                    bio: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit',
                    age: 22,
                    isHappy: false,
                    editForm: false
                }
            ]
        }
        this.appRef = React.createRef()

        this.inputClick = this.inputClick.bind(this)

        this.addUser = this.addUser.bind(this)
        this.deleteUser = this.deleteUser.bind(this)
        this.editUser = this.editUser.bind(this)
        this.updateUser = this.updateUser.bind(this)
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
            <div className="app" ref={this.appRef} id="top">
                <AppHighlight appRef={this.appRef} active={this.state.isHighlighted} />

                <Nav />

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

                <TextInputWithFocusButton />

                <div className="users-section" id="users-section">
                    <main>
                        <Users
                            users={this.state.users}
                            onDelete={this.deleteUser}
                            onEdit={this.editUser}
                            onSave={this.updateUser}
                        />
                    </main>

                    <aside>
                        <AddUser onAdd={this.addUser} />
                    </aside>
                </div>

                <div className="fruit" id="fruit-section">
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

    addUser(user) {
        const id = this.state.users.length + 1
        this.setState({ users: [...this.state.users, { id, ...user }] })

        console.log(user)
    }

    deleteUser(id) {
        this.setState({
            users: this.state.users.filter((el) => el.id !== id)
        })
    }

    editUser(id) {
        this.setState({
            users: this.state.users.map((user) =>
                user.id === id ? { ...user, editForm: !user.editForm } : user
            )
        })
    }

    updateUser(id, changes) {
        this.setState({
            users: this.state.users.map((user) =>
                user.id === id ? { ...user, ...changes, editForm: false } : user
            )
        })
    }
}

export default App;
