const path = require("path");

console.log(__filename);
console.log(__dirname);

console.log(path.basename(__filename));
console.log(path.basename(__dirname));

console.log(
  path.extname(
    // "/Applications/XAMPP/xamppfiles/htdocs/nodejs/nodeEx-238/path.js"
    __filename
  )
);
console.log(path.extname(__dirname));

console.log(path.parse(__dirname));

console.log(
  path.normalize(
    "/Applications/XAMPP/xamppfiles/htdocs///nodejs/nodeEx-238/path.js"
  )
);

// console.log(path.join(__dirname, "/images"));
console.log(path.join(__dirname, "../images"));

console.log(__dirname + "../images");
