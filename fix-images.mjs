const fs = require('fs');
const d = require('./data/colleges.json');

const campusUpdates = {
  "VIT Vellore": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/VIT_University_campus.jpg/1280px-VIT_University_campus.jpg",
  "SRM Institute of Science and Technology": "https://upload.wikimedia.org/wikipedia/commons/4/4b/SRM_University_main_building.jpg",
  "Manipal Institute of Technology": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/MIT_Manipal.jpg/1280px-MIT_Manipal.jpg",
  "Thapar Institute of Engineering and Technology": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Thapar_University_Patiala.jpg/1200px-Thapar_University_Patiala.jpg",
  "KIIT University": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Kalinga_Institute_of_Industrial_Technology_%28KIIT%29_Campus.jpg/1200px-Kalinga_Institute_of_Industrial_Technology_%28KIIT%29_Campus.jpg",
  "Shiv Nadar University": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Shiv_Nadar_University_Library.jpg/1200px-Shiv_Nadar_University_Library.jpg"
};

const logoUpdates = {
  "VIT Vellore": "https://logo.clearbit.com/vit.ac.in",
  "SRM Institute of Science and Technology": "https://logo.clearbit.com/srmist.edu.in",
  "Manipal Institute of Technology": "https://logo.clearbit.com/manipal.edu",
  "Thapar Institute of Engineering and Technology": "https://logo.clearbit.com/thapar.edu",
  "KIIT University": "https://logo.clearbit.com/kiit.ac.in",
  "Shiv Nadar University": "https://logo.clearbit.com/snu.edu.in"
};

let updated = 0;
for (const c of d) {
  if (campusUpdates[c.Name]) {
    c.campus_image = campusUpdates[c.Name];
    updated++;
  }
  if (logoUpdates[c.Name]) {
    c.logo_url = logoUpdates[c.Name];
  }
}

fs.writeFileSync('./data/colleges.json', JSON.stringify(d, null, 2));
console.log(`Updated ${updated} colleges with specific URLs.`);
