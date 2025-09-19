const fs = require("fs");

// 1. Create a file
fs.writeFile("welcome.txt", "Hello Node", (err) => {
  if (err) throw err;
  console.log("welcome.txt created!");

  // 2. Read the file after creation
  fs.readFile("welcome.txt", "utf8", (err, data) => {
    if (err) throw err;
    console.log("Content of welcome.txt:", data);
  });
});
