import { useState, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';

class GeminiService {
  private genAI: GoogleGenAI | null = null;
  private model: any = null;

  constructor() {
    this.initialize();
  }

  private async initialize() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      this.genAI = new GoogleGenAI(apiKey);
      this.model = this.genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
    }
  }

  async generateCaption(imageContext: string): Promise<string> {
    if (!this.model) return "AI Experience pending setup...";
    try {
      const prompt = `Generate a short, viral, futuristic social media caption for dupe dobe platform based on: ${imageContext}. Use cool emojis.`;
      const result = await this.model.generateContent(prompt);
      return result.response.text();
    } catch (err) {
      console.error(err);
      return "Future is loading...";
    }
  }

  async getAIRecommendations(userInterests: string[]): Promise<string[]> {
    if (!this.model) return ["Tech", "Art", "Space", "Gaming"];
    try {
      const prompt = `Suggest 5 futuristic trending topics for a social media platform based on these interests: ${userInterests.join(', ')}. Return comma separated list.`;
      const result = await this.model.generateContent(prompt);
      return result.response.text().split(',').map(s => s.trim());
    } catch (err) {
      return ["Neural Networks", "Cyber Sports", "Quantum Art", "BioHacking"];
    }
  }
}

export const aiService = new GeminiService();
