import React, { useState } from "react"
import Header from "./Header"

function Greeting() {
    const [word, setWord] = useState("Hey")

    return (
        <div>
            <Header message={word + " World!"} />
            <button onClick={() => setWord("Hello")}>Change greeting</button>
        </div>
    )
}

export default Greeting;