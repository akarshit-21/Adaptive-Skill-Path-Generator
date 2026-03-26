require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const path=require('path');

const app = express();
app.use(express.json());
app.use(cors());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post('/api/roadmap', async (req, res) => {
    const { topic, duration, level } = req.body;
    console.log(`Generating roadmap for: ${topic}, ${duration}, ${level}`);

    if (!topic) return res.status(400).json({ error: 'Topic is required' });

    try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
        
        const prompt = `
            You are an expert academic counselor. The user wants to learn "${topic}".
            They have "${duration}" of time available and their current level is "${level}".
            1. Create a structured learning roadmap broken down by the timeline. If they said 4 weeks, break it into 4 weeks. If they said 2 weeks, break it into days or weeks as appropriate.
            2. Return ONLY a raw JSON array of objects with this exact structure, no markdown:
            [
                { "week": "Week 1", "title": "Core Concepts", "description": "Learn the basics..." },
                { "week": "Week 2", "title": "Advanced Logic", "description": "Master advanced topics..." }
            ]
        `;
        
        const result = await model.generateContent(prompt);
        const textResponse = result.response.text().replace(/```json|```/g, '').trim(); 
        const roadmapData = JSON.parse(textResponse);

        console.log(`Successfully generated roadmap for ${topic}.`);

        res.json({ roadmap: roadmapData });

    } catch (error) {
        console.error("SERVER ERROR:", error.message);
        res.status(500).json({ error: 'Something went wrong while generating the roadmap.' });
    }
});

app.post('/api/module', async (req, res) => {
    const { topic, title, description } = req.body;
    console.log(`Generating lesson for: ${title}`);

    if (!title) return res.status(400).json({ error: 'Title is required' });

    try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
        
        const prompt = `
            You are an expert instructor. The user is taking a course on "${topic}".
            This module is called "${title}" and its goal is: "${description}".
            Please write a short, engaging, and detailed introductory lesson for this module.
            Format the output in clean, semantic HTML (using <h3>, <p>, <ul>, <li>, <strong> where appropriate) but DO NOT include <html>, <head>, or <body> tags. Output ONLY the inner HTML content.
            Keep it strictly under 300 words.
        `;
        
        const result = await model.generateContent(prompt);
        const htmlContent = result.response.text().replace(/```html|```/g, '').trim(); 

        res.json({ content: htmlContent });

    } catch (error) {
        console.error("SERVER ERROR:", error.message);
        res.status(500).json({ error: 'Something went wrong while generating the lesson content.' });
    }
});


// Serve React build files
app.use(express.static(path.join(__dirname, 'client/dist')));

// Catch-all: send React index.html for any route not handled above
app.get('/*', (req, res) => {
  res.sendFile(path.join(__dirname, 'client/dist', 'index.html'));
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
