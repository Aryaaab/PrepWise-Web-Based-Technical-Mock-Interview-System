const mongoose = require('mongoose');

const answerDetailSchema = new mongoose.Schema(
  {
    questionText: String,
    userAnswer: String,
    expectedKeywords: [String],
    matchedKeywords: [String],
    score: Number,
    feedback: String,
    strengths: [String],
    improvements: [String],
  },
  { _id: false }
);

const interviewResultSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    subject: {
      type: String,
      required: true,
      enum: ['OS', 'DBMS', 'CN', 'OOPS', 'DSA'],
    },
    score: {
      type: Number,
      required: true,
    },
    totalQuestions: {
      type: Number,
      required: true,
    },
    answers: [answerDetailSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model('InterviewResult', interviewResultSchema);
