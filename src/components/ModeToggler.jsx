import { useState } from "react"

function ModeToggler() {
    const [isDark, setIsDark] = useState(false)

    function handleClick() {
        const next = !isDark
        setIsDark(next)
        document.body.classList.toggle("dark", next)
    }

    return (
        <button onClick={handleClick}>
            {isDark ? "Light mode" : "Dark mode"}
        </button>
    )
}

export default ModeToggler
