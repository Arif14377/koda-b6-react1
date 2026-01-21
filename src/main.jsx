import { createRoot } from "react-dom/client";

const el = document.getElementById("root")
const root = createRoot(el)

function H1() {
    return (
        <h1>Hello World</h1>
    )
}

root.render(<H1 />)