const fs = require('fs');

// Content to write
const content = "HTML,CSS,JAVASCRIPT,TYPESCRIPT,MONGOdb,EXPRESSjs,REACT.js,Node.js";

// Write content to src.txt
fs.writeFile('src.txt', content, (err) => {
    if (err) {
        console.error("Error writing file:", err);
    } else {
        console.log("File 'src.txt' created successfully with the content.");
    }
});