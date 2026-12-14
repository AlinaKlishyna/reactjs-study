import React from "react";
import IconButton from "../IconButton";
import RegisterForm from "../RegisterForm";

class User extends React.Component {
    render() {
        const user = this.props.user

        return (
            <div className="user">
                <IconButton
                    onDelete={this.props.onDelete}
                    onEdit={this.props.onEdit}
                    id={user.id}
                />

                <h3>{user.firstname} {user.lastname}</h3>

                <p>{user.bio}</p>

                <b>{user.isHappy ? 'Happy :D' : 'Not happy :('}</b>

                {user.editForm && (
                    <RegisterForm
                        user={user}
                        onSave={(changes) => this.props.onSave(user.id, changes)}
                    />
                )}
            </div>
        )
    }
}

export default User;