import { useState } from "react"
import Button from "./Button"

function ModeToggler() {
    const [isDark, setIsDark] = useState(false)

    function handleClick() {
        const next = !isDark
        setIsDark(next)
        document.body.classList.toggle("dark", next)
    }

    return (
        <Button onClick={handleClick}>
            {isDark ? "Light mode" : "Dark mode"}
        </Button>
    )
}

export default ModeToggler
