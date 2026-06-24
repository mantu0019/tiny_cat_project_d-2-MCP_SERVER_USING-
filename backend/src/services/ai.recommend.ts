import { recommendedService } from "./cat.service";
import { generateAiResponse } from "./gemini.service";

export const aiRecommendService = async (
  kidFriendly: boolean,
  apartmentFriendly: boolean,
) => {
  const matchCatFromDb = await recommendedService(
    kidFriendly,
    apartmentFriendly,
  );

  const prompt = `
You are an expert cat adoption and cat breed recommendation specialist.

Based on the following user preferences:

- Kid Friendly: ${kidFriendly}
- Apartment Friendly: ${apartmentFriendly}

Analyze the requirements and recommend the most suitable cat breeds.

For each recommendation, provide:
1. Cat breed name
2. Why it matches the user's preferences
3. Temperament and personality
4. Suitability for families and children
5. Suitability for apartment living
6. Important care considerations

Keep the response friendly, concise, and easy for beginners to understand.

If multiple breeds match, rank them from best to least suitable.
`;

 const response = await generateAiResponse(prompt)
 return response

};
