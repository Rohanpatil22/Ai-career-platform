import mongoose from 'mongoose';

const ResumeSchema= new mongoose.Schema({

    user:{

        type:mongoose.Schema.Types.ObjectId,
        ref:'user',
        required:true,
    },

    rawText:{

        type:String,
        required:true,

    },
    
     analysis: {
      resumeScore: {
                type: Number
            },

            atsScore: {
                type: Number
            },

            strengths: {
                type: [String]
            },

            weaknesses: {
                type: [String]
            },

            missingSkills: {
                type: [String]
            },

            suggestions: {
                type: [String]
            }
    },

    originalFile:{

        type:String,
        required:true,
    },
    analysisDismissedAt: {
        type: Date,
        default: null,
    }
},{timestamps:true});

const Resume=mongoose.model('Resume',ResumeSchema);
export default Resume;
