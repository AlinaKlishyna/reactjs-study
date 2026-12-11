import React from "react"

const LINKS = [
    { href: "#top", label: "Home" },
    { href: "#users-section", label: "Users" },
    { href: "#fruit-section", label: "Fruit" },
]

function Nav() {
    return (
        <nav className="nav-bar">
            {LINKS.map((link) => (
                <a key={link.href} href={link.href}>{link.label}</a>
            ))}
        </nav>
    )
}

export default Nav
