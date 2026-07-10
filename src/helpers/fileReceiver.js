import multer from 'multer';
import path from 'path';

const diskConfig = multer.diskStorage({
  destination: 'images/',
  filename: (request, file, callback) => {
    const timestampSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    callback(null, timestampSuffix + '-' + file.originalname);
  },
});

const fileReceiver = multer({
  storage: diskConfig,
  fileFilter: (request, file, callback) => {
    const acceptableImages = /png|jpg|jpeg/;
    const fileExtension = path.extname(file.originalname).toLowerCase();
    
    if (acceptableImages.test(fileExtension)) {
      callback(null, true);
    } else {
      callback(new Error('Uploaded file must be a JPG or PNG image'));
    }
  },
  limits: {
    fileSize: 5000000 // 5MB limit
  }
});

export default fileReceiver;