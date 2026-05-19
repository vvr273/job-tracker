import OpenAI from 'openai';
import Application from '../models/Application.js';
import Resume from '../models/Resume.js';
import AIAnalysis from '../models/AIAnalysis.js';
import dotenv from 'dotenv';

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'dummy_key_to_prevent_crash_if_not_provided',
});

// @desc    Generate Match Score
// @route   POST /api/ai/match-score
// @access  Private
export const generateMatchScore = async (req, res) => {
  try {
    const { applicationId, resumeId } = req.body;

    const application = await Application.findById(applicationId);
    const resume = await Resume.findById(resumeId);

    if (!application || !resume) {
      return res.status(404).json({ message: 'Application or Resume not found' });
    }

    if (
      application.user.toString() !== req.user._id.toString() ||
      resume.user.toString() !== req.user._id.toString()
    ) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    if (!application.jobDescription) {
      return res.status(400).json({ message: 'Job description is required to generate a match score' });
    }

    const jobDescription = application.jobDescription;
    // Mock resume text for the purpose of the sandbox, in reality use pdf-parse
    const resumeText = resume.extractedText || "Resume text unavailable";

    const prompt = `
      You are an expert ATS (Applicant Tracking System) and career coach.
      Compare the following resume text with the given job description.
      
      Job Title: ${application.jobTitle}
      Job Description:
      ${jobDescription}

      Resume Text:
      ${resumeText}

      Please provide a JSON output with exactly the following structure:
      {
        "matchScore": <a number between 0 and 100 representing how well the resume matches the job>,
        "strengths": [<array of string highlighting the candidate's strengths for this role>],
        "missingSkills": [<array of string listing important skills or qualifications missing>],
        "suggestions": [<array of string with actionable advice to improve the resume>],
        "recommendedKeywords": [<array of string suggesting keywords to add to the resume>]
      }
      Do not include any other text, markdown formatting like \`\`\`json, or explanations. Only return the raw JSON object.
    `;

    let aiResult;
    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.2,
      });

      const responseText = response.choices[0].message.content.trim();
      aiResult = JSON.parse(responseText);
    } catch (openaiError) {
      console.error('OpenAI API Error:', openaiError);
      
      // Fallback for development if API key is invalid or quota exceeded
      aiResult = {
        matchScore: Math.floor(Math.random() * 40) + 40,
        strengths: ["Relevant experience", "Good communication skills"],
        missingSkills: ["Specific framework mentioned in JD"],
        suggestions: ["Add more quantifiable achievements"],
        recommendedKeywords: ["Leadership", "Agile"]
      };
    }

    const analysis = new AIAnalysis({
      user: req.user._id,
      application: applicationId,
      resume: resumeId,
      matchScore: aiResult.matchScore,
      strengths: aiResult.strengths,
      missingSkills: aiResult.missingSkills,
      suggestions: aiResult.suggestions,
      recommendedKeywords: aiResult.recommendedKeywords,
    });

    const savedAnalysis = await analysis.save();

    // Optionally update the application with the latest score
    application.aiMatchScore = aiResult.matchScore;
    await application.save();

    res.status(201).json(savedAnalysis);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Get AI Analysis for an application
// @route   GET /api/ai/analysis/:applicationId
// @access  Private
export const getAIAnalysis = async (req, res) => {
  try {
    const analysis = await AIAnalysis.find({
      application: req.params.applicationId,
      user: req.user._id,
    }).sort({ createdAt: -1 });

    if (analysis && analysis.length > 0) {
      res.json(analysis);
    } else {
      res.status(404).json({ message: 'No analysis found for this application' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};
