const fs = require("fs");

// ========== 1. WRITE FILE ==========
fs.writeFile("example.txt", "Hello Node.js!", (err) => {
    if (err) throw err;
    console.log("1. File Created: example.txt");
});

// ========== 2. READ FILE ==========
fs.readFile("example.txt", "utf8", (err, data) => {
    if (err) throw err;
    console.log("\n2. File Content:");
    console.log(data);
});

// ========== 3. APPEND TO FILE ==========
fs.appendFile("example.txt", "\nThis text is appended!", (err) => {
    if (err) throw err;
    console.log("\n3. Text Appended!");
});

// ========== 4. UPDATE FILE (overwrite) ==========
fs.writeFile("example.txt", "Updated content!", (err) => {
    if (err) throw err;
    console.log("\n4. File Updated (overwritten)!");
});

// ========== 5. RENAME FILE ==========
fs.rename("example.txt", "newExample.txt", (err) => {
    if (err) throw err;
    console.log("\n5. File Renamed to newExample.txt");
});

// ========== 6. DELETE FILE ==========
fs.unlink("newExample.txt", (err) => {
    if (err) throw err;
    console.log("\n6. File Deleted: newExample.txt");
});

// ========== 7. COPY FILE ==========
fs.writeFileSync("copySource.txt", "This is source file.");
fs.copyFile("copySource.txt", "copyDestination.txt", (err) => {
    if (err) throw err;
    console.log("\n7. File Copied to copyDestination.txt");
});

// ========== 8. CHECK IF FILE EXISTS ==========
if (fs.existsSync("copyDestination.txt")) {
    console.log("\n8. File exists: copyDestination.txt");
} else {
    console.log("\n8. File does NOT exist!");
}

// ========== 9. CREATE FOLDER ==========
if (!fs.existsSync("testFolder")) {
    fs.mkdir("testFolder", (err) => {
        if (err) throw err;
        console.log("\n9. Folder Created: testFolder");
    });
}

// ========== 10. READ FOLDER ==========
fs.readdir(".", (err, files) => {
    if (err) throw err;
    console.log("\n10. Files in current directory:");
    console.log(files);
});

// ========== 11. DELETE FOLDER ==========
if (fs.existsSync("testFolder")) {
    fs.rmdir("testFolder", (err) => {
        if (err) throw err;
        console.log("\n11. testFolder Deleted");
    });
}

// ========== 12. MOVE FILE (using rename) ==========
fs.writeFileSync("move.txt", "File to move");
fs.rename("move.txt", "moved/move.txt", (err) => {
    if (err) console.log("\n12. Move failed (folder missing)");
});
