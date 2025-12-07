const path = require("path");
const fs = require("fs");

const uploadImage = (image, filepath) => {
    const fileName = image.md5 + +new Date + 1;
    const extension = path.extname(image.name);
    image.mv(`assets/${filepath}/` + fileName + extension);
    return fileName + extension;
}

const unlinkImage = (fileName, filepath) => {
    fs.unlinkSync(path.resolve(`assets/${filepath}/${fileName}`), (err) => {
        if(err) console.error('Error deleting file:', err);
    });
}

module.exports = {
    uploadImage,
    unlinkImage
}