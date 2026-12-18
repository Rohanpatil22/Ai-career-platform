import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import authRoutes from './Routes/authRoutes.js';
import userRoutes from './Routes/userRoutes.js';
import resumeRoutes from './Routes/resumeRoutes.js';
import jobRoutes from './Routes/jobRoutes.js';
import cookieParser from 'cookie-parser';

dotenv.config();


const app=express();


app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get('/',(req,res)=>{

    console.log('iside get route')
res.send('<h1>Server is running</h1>');
})

app.use('/api/auth',authRoutes);
app.use('/api/user', userRoutes);
app.use("/api/resumes", resumeRoutes);
app.use("/api/jobs", jobRoutes);

const PORT=process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URL)
.then(() => {
    console.log('Connected to MongoDB');

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });

})
.catch((err) => {
    console.log('Error connecting to MongoDB:', err);
});
