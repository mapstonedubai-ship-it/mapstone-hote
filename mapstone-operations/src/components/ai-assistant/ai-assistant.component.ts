
import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeminiService } from '../../services/gemini.service';

interface Message {
  role: 'user' | 'ai';
  text: string;
  time: Date;
}

@Component({
  selector: 'app-ai-assistant',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ai-assistant.component.html'
})
export class AiAssistantComponent {
  gemini = inject(GeminiService);
  
  messages = signal<Message[]>([
    { role: 'ai', text: 'Hello! I am Mapstone AI. I have access to your live property, booking, and task data. How can I help you today?', time: new Date() }
  ]);
  
  userInput = '';
  isLoading = signal(false);

  async sendMessage() {
    if (!this.userInput.trim()) return;

    const userMsg = this.userInput;
    this.userInput = ''; // Clear input immediately
    
    // Add user message
    this.messages.update(msgs => [...msgs, { role: 'user', text: userMsg, time: new Date() }]);
    this.isLoading.set(true);

    // Get AI response
    const response = await this.gemini.sendMessage(userMsg);
    
    this.messages.update(msgs => [...msgs, { role: 'ai', text: response, time: new Date() }]);
    this.isLoading.set(false);
  }
}
