import { useState } from "react"
import Header from "./Header"
import Button from "./Button"

function Greeting() {
    const [word, setWord] = useState("Hey")

    return (
        <div>
            <Header message={word + " World!"} />
            <Button text="Test Button" />
            <Button />
        </div>
    )
}

export default Greeting;