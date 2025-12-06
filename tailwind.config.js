/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                primary: "#377DFF",
                "background-light": "#FFFFFF",
                "background-dark": "#111827",
            },
            fontFamily: {
                display: ["Poppins", "sans-serif"],
                "dancing-script": ["'Dancing Script'", "cursive"],
            },
            borderRadius: {
                DEFAULT: "0.5rem",
            },
        },
    },
    plugins: [],
}
