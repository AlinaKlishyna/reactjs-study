import React from "react";
import Button from "../Button";

class AddUser extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            first_name: "",
            last_name: "",
            email: "",
            isHappy: false,
        }
    }

    render() {
        return (
            <form className="formUser" ref={(el) => this.myForm = el}>
                <h3>Add user</h3>
                <input placeholder="Name" onChange={(e) => this.setState({ first_name: e.target.value })} />
                <input placeholder="First Name" onChange={(e) => this.setState({ last_name: e.target.value })} />
                <input type="email" placeholder="Email" onChange={(e) => this.setState({ email: e.target.value })} />
                <div className="formUser-checkbox">
                    <input type="checkbox" id="isHappy" onChange={(e) => this.setState({ isHappy: e.target.checked })} />
                    <label htmlFor="isHappy">Is Happy?</label>
                </div>
                <Button onClick={() => {
                    this.myForm.reset()
                    this.props.onAdd({
                        first_name: this.state.first_name,
                        last_name: this.state.last_name,
                        email: this.state.email,
                        isHappy: this.state.isHappy,
                    })
                }}>Add</Button>
            </form>
        )
    }
}

export default AddUser;