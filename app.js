const fs = require("fs");


fs.writeFile("sample.txt", "suhash", (err) => {
    if (err) throw err;
    console.log("✔ File written successfully!");

 
    fs.readFile("sample.txt", "utf8", (err, data) => {
        if (err) throw err;
        console.log("File content:");
        console.log(data);
    });
});
