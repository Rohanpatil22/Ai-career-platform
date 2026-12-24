import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import authRoutes from './Routes/authRoutes.js';
import userRoutes from './Routes/userRoutes.js';
import resumeRoutes from './Routes/resumeRoutes.js';
import jobRoutes from './Routes/jobRoutes.js';
import interviewRoutes from './Routes/interviewRoutes.js';
import cookieParser from 'cookie-parser';

dotenv.config();


const app=express();
const allowedOrigins = new Set([
  "http://localhost:5173",
  ...(process.env.FRONTEND_URL || "").split(",").map((origin) => origin.trim().replace(/\/$/, "")).filter(Boolean),
]);


app.use(
  cors({
    origin(origin, callback) {
      callback(null, !origin || allowedOrigins.has(origin));
    },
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
app.use("/api/interviews", interviewRoutes);

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  if (error.code === "LIMIT_FILE_SIZE") {
    return res.status(413).json({ message: "Please upload a resume smaller than 3 MB." });
  }
  if (error.message === "Only PDF and DOCX files allowed!") {
    return res.status(400).json({ message: error.message });
  }
  console.error("Request failed:", error.message);
  return res.status(500).json({ message: "The request could not be completed." });
});

const PORT=process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URL)
.then(() => {
    console.log('Connected to MongoDB');

    app.listen(PORT, "0.0.0.0", () => {
        console.log(`Server is running on port ${PORT}`);
    });

})
.catch((err) => {
    console.log('Error connecting to MongoDB:', err);
});
