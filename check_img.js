const fs = require('fs');
const https = require('https');
https.get("https://lh3.googleusercontent.com/d/1IEIAmROEZv5IJNkWPLB_lC4YFE9pXKuU", (res) => {
  const file = fs.createWriteStream("image.png");
  res.pipe(file);
  file.on('finish', () => {
    file.close();
    console.log("Image downloaded");
  });
});
