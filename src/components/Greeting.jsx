import { useState } from "react"
import Header from "./Header"
import ButtonCounter from "./ButtonCounter"

function Greeting() {
    const [word, setWord] = useState("Hey")

    return (
        <div>
            <Header message={word + " World!"} />
            <ButtonCounter text="Test Button" />
            <ButtonCounter />
        </div>
    )
}

export default Greeting;