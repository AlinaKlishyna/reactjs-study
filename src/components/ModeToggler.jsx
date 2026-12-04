import { useState } from "react"
import Image from "./Image"
import lightbulbOn from "../image/lightbulb_on.png"
import lightbulbOff from "../image/lightbulb_off.png"

function ModeToggler() {
    const [isDark, setIsDark] = useState(false)

    function handleClick() {
        const next = !isDark
        setIsDark(next)
        document.body.classList.toggle("dark", next)
    }

    return (
        <button
            type="button"
            className="lamp-button"
            onClick={handleClick}
            aria-label={isDark ? "Turn on light mode" : "Turn on dark mode"}
            aria-pressed={isDark}
        >
            <Image
                className={`lamp ${isDark ? "lamp-off" : "lamp-on"}`}
                image={isDark ? lightbulbOff : lightbulbOn}
            />
        </button>
    )
}

export default ModeToggler;
