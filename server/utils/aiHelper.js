import axios from 'axios';

/**
 * AI Assistant for DSA Hub to provide intelligent progressive hints,
 * concept explanations, and code reviews without immediately giving away solutions.
 */
export const getAiTutorResponse = async ({ problem, userCode, requestType, hintLevel = 1 }) => {
  const apiKey = process.env.AI_API_KEY;

  // If Gemini or OpenAI API key is provided
  if (apiKey && apiKey !== 'your_ai_api_key' && !apiKey.startsWith('your_')) {
    try {
      const prompt = constructPrompt({ problem, userCode, requestType, hintLevel });
      const apiUrl = `${process.env.AI_API_URL || 'https://generativelanguage.googleapis.com/v1beta'}/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

      const res = await axios.post(apiUrl, {
        contents: [{ parts: [{ text: prompt }] }],
      });

      const reply = res.data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (reply) return reply;
    } catch (err) {
      console.warn('AI API call failed, using intelligent built-in tutor response:', err.message);
    }
  }

  // Fallback: Rich built-in progressive hints & tutor knowledge base
  return getBuiltInTutorResponse({ problem, userCode, requestType, hintLevel });
};

function constructPrompt({ problem, userCode, requestType, hintLevel }) {
  return `You are DSA Hub's Senior DSA Tutor. 
Help a student learn without giving away the full code solution unless explicitly asked.

Problem: ${problem.title}
Difficulty: ${problem.difficulty}
Pattern: ${problem.pattern?.name || 'DSA Pattern'}
Constraints: ${problem.constraints || 'Standard'}

Request Type: ${requestType}
Hint Level: ${hintLevel} (1=Conceptual intuition, 2=Algorithm & Approach, 3=Pseudocode)
${userCode ? `Student Code:\n\`\`\`\n${userCode}\n\`\`\`` : ''}

Provide a pedagogical, encouraging, and clear explanation following the requested hint level.`;
}

function getBuiltInTutorResponse({ problem, userCode, requestType, hintLevel }) {
  if (requestType === 'hint') {
    if (problem.hints && problem.hints.length >= hintLevel) {
      return problem.hints[hintLevel - 1];
    }
    if (hintLevel === 1) {
      return `💡 **Conceptual Direction (Hint 1)**: Think about the core property of this problem. Can you identify which data structure allows you to look up or store previous states in O(1) or O(log N) time? Consider sorting or utilizing a hash map.`;
    } else if (hintLevel === 2) {
      return `⚙️ **Approach & Algorithm (Hint 2)**: Consider using the **${problem.pattern?.name || 'appropriate'}** pattern. Maintain pointers or a sliding window boundary. As you iterate through the elements, update your result dynamically rather than checking all combinations.`;
    } else {
      return `📝 **Pseudocode (Hint 3)**:\n\`\`\`\n1. Initialize result/pointers/state variables\n2. Loop through input elements:\n   a. Calculate current contribution\n   b. If condition met, update answer\n   c. Adjust window or pointers\n3. Return result\n\`\`\``;
    }
  }

  if (requestType === 'explain-concept') {
    return `### Understanding the Problem
In **${problem.title}**, your objective is to analyze the given inputs and compute the required output within the specified constraints:
- **Time target**: ${problem.expectedTimeComplexity || 'O(n)'}
- **Space target**: ${problem.expectedSpaceComplexity || 'O(1)'}

**Why Brute Force is too slow:**
A naive approach would check all pairs or permutations, requiring higher complexity. By leveraging the **${problem.pattern?.name || 'optimal'}** pattern, we eliminate redundant checks.`;
  }

  if (requestType === 'analyze-code') {
    return `### Code Analysis
Your code approach shows a great start! Here are key points to review:
1. **Edge Cases**: Check how your code handles empty inputs, single element lists, or negative numbers.
2. **Loop Invariants**: Ensure indices do not go out of bounds.
3. **Time Complexity**: Verify that your inner logic runs within optimal limits.`;
  }

  return `Here is some guidance on **${problem.title}**: Review the pattern notes in the left panel to see how similar problems are solved!`;
}
