const inputClick = () => console.log("Clicked")
const mouseOver = () => console.log("Mouse over")

const helpText = "Help text"
const elements = (
    <div className="default">
        <h1>Set field</h1>

        <input placeholder={helpText}
            onClick={inputClick} onMouseEnter={mouseOver} />

        <p>{helpText == "Help text" ? "Yes" : "No"}</p>
    </div>
)
const root = ReactDOM.createRoot(document.getElementById("root"))

root.render(elements)
