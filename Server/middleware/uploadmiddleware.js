import multer from 'multer';
import path from 'path';
import os from 'os';
import { randomUUID } from 'crypto';

const storage = multer.diskStorage({
 
  destination(req, file, cb) {
    cb(null, os.tmpdir());
  },
  filename(req, file, cb) {
    cb(null, `${randomUUID()}${path.extname(file.originalname).toLowerCase()}`);
  },
});

function checkFileType(file, cb) {
   console.log('Storage configuration set up...');
  const extname = [".pdf", ".docx"].includes(path.extname(file.originalname).toLowerCase());

  const allowedMimeTypes = [
    "application/pdf",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ];

  const mimetype = allowedMimeTypes.includes(file.mimetype);

  if (extname && mimetype) {
    cb(null, true);
  } else {
    cb(new Error("Only PDF and DOCX files allowed!"));

  }
}

export const upload = multer({
  storage,
  limits: { fileSize: 3 * 1024 * 1024, files: 1 },
  fileFilter: function (req, file, cb) {
    checkFileType(file, cb);
  },
});

//export default upload;
