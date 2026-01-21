# Create Project React Using Vite

## How to create this project:
1. npm init -y
2. npm i -D vite (khusus development)
3. .gitignore
4. npm i react react-dom
5. supaya vite paham dev menggunakan react: npm i -D @vitejs/plugin-react
6. buat config agar vite tau project memakai react: buat file vite.config.jsx
di package.json ganti modules
di vite.config.js:
import react from "@vitejs/plugin-react"
import {defineConfig} from "vite"

export default defineConfig({
    plugins: [
        react()
    ]
})

7. biasanya ada file main.jsx di dalam folder src
8. di dalam main.jsx:
import {createRoot} from "react-dom/client";
import React from "react"; //bisa dihilangkan kecuali ingin menggunakan method react

const el = document.getElementById("root")
const root = createRoot(el)

const H1 = function() {
    return (<h1>Hello World</h1>)
}

cara panggil component: <H1/>

9. render tulis di baris paling bawah main.jsx:
<element root>.render(<H1/>)

10. load script: tulis di index.html
script type:module src main.jsx