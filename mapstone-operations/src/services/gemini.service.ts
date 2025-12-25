
import { Injectable, inject } from '@angular/core';
import { GoogleGenAI } from '@google/genai';
import { DataService } from './data.service';

@Injectable({
  providedIn: 'root'
})
export class GeminiService {
  private dataService = inject(DataService);
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env['API_KEY'] || '' });
  }

  async sendMessage(userMessage: string): Promise<string> {
    try {
      if (!process.env['API_KEY']) {
        return "Error: API Key is missing.";
      }

      // Prepare Context
      const context = {
        role: "Mapstone Holiday Homes Internal Assistant",
        mission: "Assist operations staff with bookings, compliance, cleaning tasks, and finances.",
        currentDate: new Date().toISOString().split('T')[0],
        data: {
          properties: this.dataService.properties(),
          bookings: this.dataService.bookings(),
          tasks: this.dataService.tasks()
        }
      };

      const prompt = `
        System: You are 'Mapstone AI', an internal assistant for Mapstone Holiday Homes Dubai.
        Current Date: ${context.currentDate}.
        
        Here is the current live database state in JSON:
        ${JSON.stringify(context.data)}

        User Request: ${userMessage}

        Instructions:
        1. Answer based ONLY on the provided JSON data.
        2. Be professional, concise, and operational.
        3. If asking about revenue, calculate it from the bookings list.
        4. If asking about cleaning, check the tasks list.
        5. If the answer isn't in the data, say you don't have that info.
      `;

      const response = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      return response.text || "I couldn't generate a response.";
    } catch (e) {
      console.error(e);
      return "Sorry, I encountered an error connecting to the AI service.";
    }
  }
}
