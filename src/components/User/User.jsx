import React from "react";
import ImageButton from "../IconButton";

class User extends React.Component {
    user = this.props.user

    render() {
        return (
            <div className="user">
                <ImageButton />
                <h3>{this.user.firstname} {this.user.lastname}</h3>
                <p>{this.user.bio}</p>
                <b>{this.user.isHappy ? 'Happy :D' : 'Not happy :('}</b>
            </div>
        )
    }
}

export default User;