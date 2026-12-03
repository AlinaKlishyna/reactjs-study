import React from "react";
import Image from "./Image";
import logo from "../image/logo.png"

class Header extends React.Component {
    render() {
        return (
            <div className="header">
                <header>{this.props.title}</header>
                <Image image={logo} />
            </div>
        )
    }
}

export default Header;
