import express from 'express';
import web from './routes/web.js'
import connectDB from './config/db.js';
import cors from 'cors';
import multer from 'multer';
import productRoutes from './routes/proroute.js';
import categoryRoutes from './routes/categroute.js';
import path from 'path';
import { fileURLToPath } from 'url';
import authRoutes from './routes/userroute.js';
import profileRoutes from './routes/profileroute.js';
import cookieParser from 'cookie-parser';

const app = express();
//isko uper krna ha npm i cors
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));

// Use cookie-parser middleware
app.use(cookieParser());
connectDB();


app.use(express.json())







//----------------------file uploading ka kaam----------------------/////


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const fileStorage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'images');
    },
    filename: (req, file, cb) => {
        cb(null, new Date().toISOString().replace(/:/g, '-') + '-' + file.originalname);
    }
});

const fileFilter = (req, file, cb) => {
    if (
        file.mimetype === 'image/png' ||
        file.mimetype === 'image/jpg' ||
        file.mimetype === 'image/jpeg'
    ) {
        cb(null, true);
    } else {
        cb(null, false);
    }
};
app.use(multer({ storage: fileStorage, fileFilter: fileFilter }).single('image'));
app.use('/images', express.static(path.join(__dirname, 'images')));

/// end///////////////////

app.use("/student",web)
app.use('/admin', productRoutes);
app.use('/cat', categoryRoutes);
////// user login///////////

app.use('/user', authRoutes);

app.use('/profile', profileRoutes);


const port = process.env.PORT || 8082;

app.listen(port, () => console.log(`Server running on port ${port}`));