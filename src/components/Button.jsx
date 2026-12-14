import React from "react"

const Button = ({ children, type = "button", className = "", ...rest }) => (
    <button type={type} className={["button", className].filter(Boolean).join(" ")} {...rest}>
        {children}
    </button>
)

export default Button
