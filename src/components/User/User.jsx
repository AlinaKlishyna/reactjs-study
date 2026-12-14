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

                <div className="user-main">
                    <img className="user-avatar" src={user.avatar} alt={`${user.first_name} ${user.last_name}`} />

                    <div className="user-info">
                        <h3>{user.first_name} {user.last_name}</h3>
                        <p>{user.email}</p>
                        <b>{user.isHappy ? 'Happy :D' : 'Not happy :('}</b>
                    </div>
                </div>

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