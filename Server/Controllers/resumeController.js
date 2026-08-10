import fs from 'fs';
import { createRequire } from "module";
import mammoth from 'mammoth';
import Resume from '../models/Resume.js'; 
import dotenv from 'dotenv';

import OpenAI from "openai";

dotenv.config();

console.log(process.env.GROQ_API_KEY);
const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});


const require = createRequire(import.meta.url);
const { PDFParse } = require("pdf-parse");


export const uploadresume=async(req, res)=>{

  console.log('Uploading resume...');
    try{
        if(!req.file)
        {
            return res.status(400).json({message:"No file uploaded"});
        }

        let filePath=req.file.path;
        let extractedText;

        //PDF file
        if (req.file.mimetype === "application/pdf") {
          console.log("Processing PDF file:", filePath);
        const dataBuffer = fs.readFileSync(filePath);
        const parser = new PDFParse({
        data: dataBuffer
    });

    const result = await parser.getText();


        console.log("PDF pages:", result.numpages);
    console.log("Extracted text:", JSON.stringify(result.text));
    console.log("Extracted text length:", result.text?.length);
        extractedText = result.text;
        }

        //DOCX file
      
        else if (req.file.mimetype ==="application/vnd.openxmlformats-officedocument.wordprocessingml.document") 
        {
            const result = await mammoth.extractRawText({ path: filePath });
            extractedText = result.value;
        }
        else {
            return res.status(400).json({
            message: "Unsupported file type",
        });
    }

    console.log("Extracted Text:", extractedText);
    const analysis = await analyzeResume(extractedText);
   // const analysis = await analyzeResume('Hello');
    console.log("Resume Analysis:", analysis);
    //console.log("Extracted Text:", extractedText);
        const resume = await Resume.create({
        user: req.user._id,
        rawText: extractedText,
        analysis: JSON.parse(analysis),
        originalFile: req.file.filename,
        });

        res.status(201).json({
        message: "Resume uploaded successfully",
        resume,
        });

    }catch(error){

        return res.status(500).json({message:error.message});
    }

}

const analyzeResume = async (resumeText) => {
  try {

    // Prevent huge token usage
    //const trimmedResume = resumeText.slice(0, 4000);

    const prompt = `
Analyze the following resume.

Resume:
${resumeText}

Return ONLY valid JSON. Do not include markdown, code fences, or any additional text.

Use exactly this structure:

{
  "resumeScore": 0,
  "atsScore": 0,
  "strengths": [],
  "weaknesses": [],
  "missingSkills": [],
  "suggestions": []
}

Rules:
- resumeScore: number from 0 to 100
- atsScore: number from 0 to 100
- strengths: array of strings
- weaknesses: array of strings
- missingSkills: array of strings
- suggestions: array of strings
`;

    const response = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: "You are an expert ATS resume analyzer.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.5,
      max_tokens: 700,
    });

    return response.choices[0].message.content;

  } catch (error) {
    console.error(error);
    throw new Error(error.message);
  }
};

export default analyzeResume;