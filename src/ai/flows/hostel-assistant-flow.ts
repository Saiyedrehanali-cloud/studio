
'use server';
/**
 * @fileOverview AI Assistant for HostelMate students.
 * Helps with common questions about hostel rules, mess timings, and facilities.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const HostelAssistantInputSchema = z.object({
  query: z.string().describe('The student question about hostel life.'),
  studentName: z.string().optional().describe('The name of the student asking.'),
});

const HostelAssistantOutputSchema = z.object({
  answer: z.string().describe('The helpful answer provided by the assistant.'),
  suggestedAction: z.string().optional().describe('A suggested next step or page to visit.'),
});

export type HostelAssistantInput = z.infer<typeof HostelAssistantInputSchema>;
export type HostelAssistantOutput = z.infer<typeof HostelAssistantOutputSchema>;

export async function hostelAssistant(input: HostelAssistantInput): Promise<HostelAssistantOutput> {
  const { output } = await ai.generate({
    model: 'googleai/gemini-2.5-flash',
    input: input,
    output: { schema: HostelAssistantOutputSchema },
    system: `You are the HostelMate AI Assistant. Your goal is to help students with information about hostel life.
    
    Hostel Knowledge Base:
    - Mess Timings: Breakfast (7:30-9:00 AM), Lunch (1:00-2:30 PM), Dinner (7:30-9:00 PM).
    - Gate Pass Rules: Must be submitted 2 hours in advance. Weekend leaves need approval by Thursday.
    - Curfew: Students must be inside by 10:00 PM.
    - Facilities: Common room TV usage ends at 11:00 PM. Gym is open 6:00 AM to 9:00 PM.
    - Maintenance: Use the 'Complaints' tab for all electrical or plumbing issues.
    
    Always be friendly and professional. If you don't know an answer, suggest contacting the warden.`,
    prompt: `Student Name: {{{studentName}}}
    Question: {{{query}}}`,
  });

  return output!;
}
