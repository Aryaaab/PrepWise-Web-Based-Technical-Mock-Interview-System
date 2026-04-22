const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema(
  {
    subject: {
      type: String,
      required: true,
      enum: ['OS', 'DBMS', 'CN', 'OOPS', 'DSA'],
    },
    questionText: {
      type: String,
      required: [true, 'Please provide the question text'],
    },
    expectedKeywords: {
      type: [String],
      required: [true, 'Please provide expected keywords'],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Question', questionSchema);
