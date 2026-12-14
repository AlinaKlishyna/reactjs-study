import React, { useEffect, useState } from "react"
import Button from "./Button"

const ButtonCounter = (props) => {
    const [click, setClick] = useState(0)

    useEffect(() => {
        document.title = `You clicked ${click}`
    })

    return (
        <Button onClick={() => setClick(click + 1)}>{props.text} {click}</Button>
    )
}

ButtonCounter.defaultProps = {
    text: "Default"
}

export default ButtonCounter
