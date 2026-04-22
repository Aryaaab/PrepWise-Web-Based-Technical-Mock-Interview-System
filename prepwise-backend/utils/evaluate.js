/**
 * Enhanced AI Answer Evaluation Engine with OpenAI Integration
 *
 * Scoring dimensions:
 * 1. Keyword Match (30%) — direct + synonym matching
 * 2. Coverage (20%) — how many keyword categories are covered
 * 3. Depth (20%) — answer length, explanation patterns, linking words
 * 4. Structure (15%) — clear explanations, examples, comparisons
 * 5. AI Feedback (15%) — clarity, correctness, completeness from OpenAI
 *
 * Returns: score, feedback, strengths[], improvements[], matchedKeywords[]
 */

const OpenAI = require('openai');
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Synonym groups for common CS terms
const SYNONYM_MAP = {
  'process': ['task', 'program in execution', 'running program'],
  'thread': ['lightweight process', 'execution unit'],
  'memory': ['RAM', 'storage', 'main memory', 'primary memory'],
  'deadlock': ['dead lock', 'circular blocking', 'resource deadlock'],
  'mutual exclusion': ['mutex', 'mutually exclusive'],
  'paging': ['page replacement', 'pages'],
  'virtual memory': ['virtual address', 'logical memory'],
  'normalization': ['normal form', 'normalisation'],
  'ACID': ['atomicity consistency isolation durability'],
  'atomicity': ['atomic', 'all or nothing'],
  'consistency': ['consistent state', 'data consistency'],
  'isolation': ['isolated', 'concurrent isolation'],
  'durability': ['durable', 'permanent'],
  'index': ['indexing', 'indexed'],
  'join': ['joining', 'table join'],
  'TCP': ['transmission control protocol'],
  'UDP': ['user datagram protocol'],
  'DNS': ['domain name system', 'domain name server'],
  'HTTP': ['hypertext transfer protocol'],
  'HTTPS': ['secure HTTP', 'HTTP secure'],
  'SSL': ['secure socket layer', 'secure sockets layer'],
  'TLS': ['transport layer security'],
  'encapsulation': ['data hiding', 'information hiding', 'encapsulate'],
  'inheritance': ['inherit', 'derived class', 'extending'],
  'polymorphism': ['poly morph', 'many forms'],
  'abstraction': ['abstract', 'hiding complexity'],
  'overloading': ['overload', 'compile time polymorphism'],
  'overriding': ['override', 'runtime polymorphism'],
  'array': ['arrays', 'list'],
  'linked list': ['linkedlist', 'singly linked', 'doubly linked'],
  'stack': ['LIFO', 'last in first out'],
  'queue': ['FIFO', 'first in first out'],
  'binary search tree': ['BST', 'binary tree'],
  'sorting': ['sort', 'sorted', 'ordering'],
  'time complexity': ['complexity', 'Big O', 'big-o'],
  'divide and conquer': ['divide & conquer', 'split and merge'],
};

// Linking / explanation words that indicate depth
const EXPLANATION_PATTERNS = [
  'because', 'therefore', 'for example', 'such as', 'which means',
  'in other words', 'this ensures', 'the reason', 'this allows',
  'as a result', 'due to', 'hence', 'moreover', 'furthermore',
  'specifically', 'in contrast', 'compared to', 'unlike', 'similarly',
  'the advantage', 'the disadvantage', 'this is important',
];

function findSynonymMatch(keyword, answerLower) {
  // Direct match
  if (answerLower.includes(keyword.toLowerCase())) return true;

  // Synonym match
  const synonyms = SYNONYM_MAP[keyword.toLowerCase()] || [];
  return synonyms.some(syn => answerLower.includes(syn.toLowerCase()));
}

async function getAIFeedback(question, userAnswer, expectedKeywords) {
  try {
    const prompt = `
Evaluate this interview answer for a computer science question.

Question: ${question}

User Answer: ${userAnswer}

Expected Keywords: ${expectedKeywords.join(', ')}

Provide a JSON response with:
- clarity: score 1-10 (how clear and understandable)
- correctness: score 1-10 (how accurate the information)
- completeness: score 1-10 (how comprehensive the answer)
- feedback: brief feedback text
- strengths: array of 2-3 strengths
- improvements: array of 2-3 areas to improve

Response format: {"clarity": number, "correctness": number, "completeness": number, "feedback": "string", "strengths": ["str1", "str2"], "improvements": ["imp1", "imp2"]}
    `;

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 300,
      temperature: 0.3,
    });

    const content = response.choices[0].message.content.trim();
    return JSON.parse(content);
  } catch (error) {
    console.error('AI feedback error:', error);
    // Fallback to simulation
    return {
      clarity: 5,
      correctness: 5,
      completeness: 5,
      feedback: 'AI evaluation unavailable. Using basic scoring.',
      strengths: ['Answer provided'],
      improvements: ['Add more detail'],
    };
  }
}

async function evaluateAnswer(userAnswer, expectedKeywords, questionText) {
  if (!userAnswer || userAnswer.trim() === '') {
    return {
      matchedKeywords: [],
      score: 0,
      feedback: 'No answer was provided. Try to explain the concept in your own words.',
      strengths: [],
      improvements: ['Provide a verbal or written response to the question.'],
    };
  }

  const answerLower = userAnswer.toLowerCase();
  const words = answerLower.split(/\s+/).filter(w => w.length > 0);
  const wordCount = words.length;

  // --- 1. Keyword Matching (30%) ---
  const matchedKeywords = expectedKeywords.filter(kw => findSynonymMatch(kw, answerLower));
  const missedKeywords = expectedKeywords.filter(kw => !findSynonymMatch(kw, answerLower));
  const keywordRatio = expectedKeywords.length > 0
    ? matchedKeywords.length / expectedKeywords.length
    : 0;
  const keywordScore = keywordRatio * 30;

  // --- 2. Coverage Score (20%) ---
  const coverageScore = keywordRatio >= 0.8 ? 20
    : keywordRatio >= 0.6 ? 15
    : keywordRatio >= 0.4 ? 10
    : keywordRatio >= 0.2 ? 5
    : 0;

  // --- 3. Depth Score (20%) ---
  let depthScore = 0;
  if (wordCount >= 80) depthScore = 20;
  else if (wordCount >= 50) depthScore = 16;
  else if (wordCount >= 30) depthScore = 12;
  else if (wordCount >= 15) depthScore = 8;
  else if (wordCount >= 5) depthScore = 4;
  else depthScore = 0;

  // --- 4. Structure Score (15%) ---
  const explanationCount = EXPLANATION_PATTERNS.filter(p => answerLower.includes(p)).length;
  let structureScore = 0;
  if (explanationCount >= 4) structureScore = 15;
  else if (explanationCount >= 3) structureScore = 12;
  else if (explanationCount >= 2) structureScore = 9;
  else if (explanationCount >= 1) structureScore = 5;
  else structureScore = 0;

  // --- 5. AI Feedback (15%) ---
  const aiFeedback = await getAIFeedback(questionText, userAnswer, expectedKeywords);
  const aiScore = ((aiFeedback.clarity + aiFeedback.correctness + aiFeedback.completeness) / 30) * 15;

  // --- Final Score ---
  let finalScore = Math.round(Math.min(100, Math.max(0, keywordScore + coverageScore + depthScore + structureScore + aiScore)));

  // --- Combine Strengths & Improvements ---
  const strengths = [...new Set([
    ...(keywordRatio >= 0.7 ? ['Strong keyword coverage'] : []),
    ...(wordCount >= 30 ? ['Good answer length'] : []),
    ...(explanationCount >= 2 ? ['Well-structured explanation'] : []),
    ...aiFeedback.strengths,
  ])];

  const improvements = [...new Set([
    ...(keywordRatio < 0.5 && missedKeywords.length > 0 ? [`Missing concepts: ${missedKeywords.slice(0, 3).join(', ')}`] : []),
    ...(wordCount < 15 ? ['Answer too brief'] : []),
    ...(explanationCount < 1 ? ['Add explanations with linking words'] : []),
    ...aiFeedback.improvements,
  ])];

  // --- Feedback ---
  const feedback = aiFeedback.feedback || `Score: ${finalScore}%. ${matchedKeywords.length}/${expectedKeywords.length} key concepts covered.`;

  return {
    matchedKeywords,
    score: finalScore,
    feedback,
    strengths: strengths.length > 0 ? strengths : ['Keep practicing'],
    improvements: improvements.length > 0 ? improvements : ['Great job'],
  };
}

module.exports = { evaluateAnswer };
