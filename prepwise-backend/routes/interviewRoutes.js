const express = require('express');
const Question = require('../models/Question');
const InterviewResult = require('../models/InterviewResult');
const { protect } = require('../middleware/auth');
const { evaluateAnswer } = require('../utils/evaluate');

const router = express.Router();

// @route   GET /api/interview/questions/:subject
// @desc    Get questions for a specific subject
// @access  Private
router.get('/questions/:subject', protect, async (req, res) => {
  try {
    const { subject } = req.params;
    const validSubjects = ['OS', 'DBMS', 'CN', 'OOPS', 'DSA'];

    if (!validSubjects.includes(subject.toUpperCase())) {
      return res.status(400).json({ message: 'Invalid subject. Choose from OS, DBMS, CN, OOPS, DSA.' });
    }

    const questions = await Question.find({ subject: subject.toUpperCase() });

    if (questions.length === 0) {
      return res.status(404).json({ message: 'No questions found for this subject.' });
    }

    // Send questions without revealing expected keywords to the frontend
    const sanitizedQuestions = questions.map((q) => ({
      _id: q._id,
      subject: q.subject,
      questionText: q.questionText,
    }));

    res.json(sanitizedQuestions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error while fetching questions' });
  }
});

// @route   POST /api/interview/evaluate
// @desc    Evaluate user answers and save the result
// @access  Private
// @body    { subject: string, answers: [{ questionId: string, userAnswer: string }] }
router.post('/evaluate', protect, async (req, res) => {
  try {
    const { subject, answers } = req.body;

    if (!subject || !answers || !Array.isArray(answers) || answers.length === 0) {
      return res.status(400).json({ message: 'Please provide subject and answers array.' });
    }

    // Fetch questions with their keywords
    const questionIds = answers.map((a) => a.questionId);
    const questions = await Question.find({ _id: { $in: questionIds } });

    // Create a map for quick lookup
    const questionMap = {};
    questions.forEach((q) => {
      questionMap[q._id.toString()] = q;
    });

    // Evaluate each answer
    let totalScore = 0;
    const evaluatedAnswers = [];

    for (const ans of answers) {
      const question = questionMap[ans.questionId];
      if (!question) continue;

      const result = await evaluateAnswer(ans.userAnswer, question.expectedKeywords, question.questionText);

      evaluatedAnswers.push({
        questionText: question.questionText,
        userAnswer: ans.userAnswer,
        expectedKeywords: question.expectedKeywords,
        matchedKeywords: result.matchedKeywords,
        score: result.score,
        feedback: result.feedback,
        strengths: result.strengths,
        improvements: result.improvements,
      });

      totalScore += result.score;
    }

    // Calculate overall percentage score
    const overallScore =
      evaluatedAnswers.length > 0
        ? Math.round(totalScore / evaluatedAnswers.length)
        : 0;

    // Save result to database
    const interviewResult = await InterviewResult.create({
      userId: req.user._id,
      subject: subject.toUpperCase(),
      score: overallScore,
      totalQuestions: evaluatedAnswers.length,
      answers: evaluatedAnswers,
    });

    res.json({
      _id: interviewResult._id,
      subject: interviewResult.subject,
      score: overallScore,
      totalQuestions: evaluatedAnswers.length,
      answers: evaluatedAnswers,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error during evaluation' });
  }
});

// @route   GET /api/interview/history
// @desc    Get interview history for logged-in user
// @access  Private
router.get('/history', protect, async (req, res) => {
  try {
    const results = await InterviewResult.find({ userId: req.user._id })
      .sort({ createdAt: -1 });

    res.json(results);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error while fetching history' });
  }
});

module.exports = router;
