/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#f0f9ff',
                    100: '#e0f2fe',
                    200: '#bae6fd',
                    300: '#7dd3fc',
                    400: '#38bdf8',
                    500: '#0ea5e9',
                    600: '#0284c7',
                    700: '#0369a1',
                    800: '#075985',
                    900: '#0c4a6e',
                },
                gold: {
                    100: '#F5ECD7',
                    200: '#EBD9AF',
                    300: '#E1C687',
                    400: '#D4AF37',
                    500: '#C4A028',
                    600: '#9C801F',
                    700: '#745F17',
                    800: '#4D3F0F',
                    900: '#2C2408',
                },
                charcoal: {
                    50: '#F5F5F5',
                    100: '#E8E8E8',
                    200: '#D1D1D1',
                    300: '#B0B0B0',
                    400: '#888888',
                    500: '#5E5E5E',
                    600: '#4A4A4A',
                    700: '#3A3A3A',
                    800: '#2C2C2C',
                    900: '#1A1A1A',
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                serif: ['Playfair Display', 'Georgia', 'serif'],
            },
        },
    },
    plugins: [],
}
