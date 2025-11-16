const mongoose = require("mongoose");

const QuestionSchema = new mongoose.Schema({
  questionName: String,
  questionDes: String,
  questionUrl: String,
  createdAt: {
    type: Date,
    default: Date.now(),
  },
  answers: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Answers",
  },
  user: Object,
  likes: { type: Number, default: 0 }, // Stores total likes count
  likedUsers: { type: Map, of: Boolean, default: {} }, // Tracks users who liked the post
});

module.exports = mongoose.model("Questions", QuestionSchema);
