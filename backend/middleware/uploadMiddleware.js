const multer = require("multer");
const path = require("path");
const fs = require("fs");

// ==========================================
// DAY 20 - TASK 2
// RESUME UPLOAD MIDDLEWARE
// ==========================================

// Create resume upload directory
const uploadDirectory = path.join(
    __dirname,
    "../uploads/resumes"
);

if (!fs.existsSync(uploadDirectory)) {
    fs.mkdirSync(uploadDirectory, {
        recursive: true
    });
}

// Configure storage
const storage = multer.diskStorage({

    destination: function (req, file, cb) {

        cb(null, uploadDirectory);

    },

    filename: function (req, file, cb) {

        const uniqueName =
            Date.now() +
            "-" +
            Math.round(Math.random() * 1E9) +
            path.extname(file.originalname).toLowerCase();

        cb(null, uniqueName);

    }

});

// Accept PDF files only
function fileFilter(req, file, cb) {

    const extension = path.extname(
        file.originalname
    ).toLowerCase();

    if (
        extension === ".pdf" &&
        file.mimetype === "application/pdf"
    ) {

        cb(null, true);

    } else {

        cb(
            new Error("Only PDF resume files are allowed!")
        );

    }

}

// Configure Multer
const uploadResume = multer({

    storage: storage,

    fileFilter: fileFilter,

    limits: {
        fileSize: 5 * 1024 * 1024
    }

});

module.exports = uploadResume;