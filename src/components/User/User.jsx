import React from "react";
import IconButton from "../IconButton";

class User extends React.Component {
    user = this.props.user

    render() {
        return (
            <div className="user">
                <IconButton onDelete={this.props.onDelete} id={this.user.id} />
                <h3>{this.user.firstname} {this.user.lastname}</h3>
                <p>{this.user.bio}</p>
                <b>{this.user.isHappy ? 'Happy :D' : 'Not happy :('}</b>
            </div>
        )
    }
}

export default User;