/** @type {import('tailwindcss').Config} */
module.exports = {
    theme: {
        extend: {},
    },
    variants: [],
    plugins: [
        require("@tailwindcss/forms"),
        require("@tailwindcss/aspect-ratio")
    ],
}