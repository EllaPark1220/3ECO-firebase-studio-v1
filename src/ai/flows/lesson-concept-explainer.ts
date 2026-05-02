'use server';
/**
 * @fileOverview An AI tool that generates calm, concise, context-sensitive explanations for economic concepts.
 *
 * - explainLessonConcept - A function that handles the economic concept explanation process.
 * - LessonConceptExplainerInput - The input type for the explainLessonConcept function.
 * - LessonConceptExplainerOutput - The return type for the explainLessonConcept function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LessonConceptExplainerInputSchema = z.object({
  concept: z.string().describe('The economic concept to be explained.'),
  lessonContext: z
    .string()
    .describe(
      'The context from the lesson where the concept appeared, providing surrounding text or a summary to aid in a context-sensitive explanation.'
    ),
});
export type LessonConceptExplainerInput = z.infer<
  typeof LessonConceptExplainerInputSchema
>;

const LessonConceptExplainerOutputSchema = z.object({
  explanation: z
    .string()
    .describe('A calm, concise, and context-sensitive explanation of the economic concept.'),
});
export type LessonConceptExplainerOutput = z.infer<
  typeof LessonConceptExplainerOutputSchema
>;

export async function explainLessonConcept(
  input: LessonConceptExplainerInput
): Promise<LessonConceptExplainerOutput> {
  return lessonConceptExplainerFlow(input);
}

const lessonConceptExplainerPrompt = ai.definePrompt({
  name: 'lessonConceptExplainerPrompt',
  input: {schema: LessonConceptExplainerInputSchema},
  output: {schema: LessonConceptExplainerOutputSchema},
  prompt: `You are an expert economic educator for the "경제 판단력 교과서" (Economic Judgment Textbook) web app.
Your goal is to provide a calm, concise, and context-sensitive explanation of an economic concept.

Adhere strictly to the app's tone:
- Avoid any gamification, hooking language, urgency, or celebratory phrases.
- Present information like a well-organized library notebook.
- Your explanations should be neutral, informative, and focused solely on clarification.
- Do NOT give explicit answers to quiz questions or hint at them.

Explain the following economic concept:

Concept: {{{concept}}}

Consider the following lesson context to make your explanation context-sensitive:

Lesson Context: {{{lessonContext}}}

Provide a clear, simple, and accurate explanation that a learner can use to deepen their understanding without distractions.`,
});

const lessonConceptExplainerFlow = ai.defineFlow(
  {
    name: 'lessonConceptExplainerFlow',
    inputSchema: LessonConceptExplainerInputSchema,
    outputSchema: LessonConceptExplainerOutputSchema,
  },
  async input => {
    const {output} = await lessonConceptExplainerPrompt(input);
    return output!;
  }
);
