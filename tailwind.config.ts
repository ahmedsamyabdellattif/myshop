import type { Config } from 'tailwindcss'
export default {
content: ["./src/app/**/*.{ts,tsx}", "./src/components/**/*.{ts,tsx}"],
theme: {
extend: {
colors: {
primary: {
DEFAULT: '#0f766e',
},
petrol: '#0d3b66'
}
}
},
plugins: [],
} as Config