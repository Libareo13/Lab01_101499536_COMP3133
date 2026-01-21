const fs = require("fs");
const csv = require("csv-parser");

// File names
const canadaFile = "canada.txt";
const usaFile = "usa.txt";

// Delete files if they already exist
if (fs.existsSync(canadaFile)) {
  fs.unlinkSync(canadaFile);
}

if (fs.existsSync(usaFile)) {
  fs.unlinkSync(usaFile);
}

// Write headers to both files
fs.appendFileSync(canadaFile, "country,year,population\n");
fs.appendFileSync(usaFile, "country,year,population\n");

// Read CSV file
fs.createReadStream("input_countries.csv")
  .pipe(csv())
  .on("data", (row) => {
    const country = row.country.toLowerCase();

    if (country === "canada") {
      fs.appendFileSync(
        canadaFile,
        `${row.country},${row.year},${row.population}\n`
      );
    }

    if (country === "united states" || country === "usa") {
      fs.appendFileSync(
        usaFile,
        `${row.country},${row.year},${row.population}\n`
      );
    }
  })
  .on("end", () => {
    console.log("Files successfully created.");
  });
