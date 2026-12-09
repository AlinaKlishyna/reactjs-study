import React from "react";

class AddUser extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            firstname: "",
            lastname: "",
            bio: "",
            age: 1,
            isHappy: false,
        }
    }

    render() {
        return (
            <form className="formUser" ref={(el) => this.myForm = el}>
                <h3>Add user</h3>
                <input placeholder="Name" onChange={(e) => this.setState({ firstname: e.target.value })} />
                <input placeholder="First Name" onChange={(e) => this.setState({ lastname: e.target.value })} />
                <textarea placeholder="Bio" onChange={(e) => this.setState({ bio: e.target.value })} ></textarea>
                <input placeholder="Age" onChange={(e) => this.setState({ age: e.target.value })} />
                <div className="formUser-checkbox">
                    <input type="checkbox" id="isHappy" onChange={(e) => this.setState({ isHappy: e.target.checked })} />
                    <label htmlFor="isHappy">Is Happy?</label>
                </div>
                <button className="button" type="button" onClick={() => {
                    this.myForm.reset()
                    this.props.onAdd({
                        firstname: this.state.firstname,
                        lastname: this.state.lastname,
                        bio: this.state.bio,
                        age: this.state.age,
                        isHappy: this.state.isHappy,
                    })
                }}>Add</button>
            </form>
        )
    }
}

export default AddUser;