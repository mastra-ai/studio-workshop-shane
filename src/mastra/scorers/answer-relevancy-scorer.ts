import { createAnswerRelevancyScorer } from "@mastra/evals/scorers/prebuilt";

export const answerRelevancyScorer = createAnswerRelevancyScorer({
  model: "openai/gpt-4o-mini",
});
