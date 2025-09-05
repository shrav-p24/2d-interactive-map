//a bundle transcripts the js code so it can run
//in the browser, but also does optimizations, minimifactions
//so code takes least amt of space
import { defineConfig } from "vite";
export default defineConfig({
    base: "./",
    build:{
        minify:"terser",
    },
});