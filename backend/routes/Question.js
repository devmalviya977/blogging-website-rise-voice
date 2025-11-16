const express = require("express");
const router = express.Router();
const questionDB = require("../models/Question");

// Add a new question
router.post("/", async (req, res) => {
  console.log(req.body);

  try {
    await questionDB
      .create({
        questionName: req.body.questionName,
        questionDes: req.body.questionDes,
        questionUrl: req.body.questionUrl,
        user: req.body.user,
      })
      .then(() => {
        res.status(201).send({
          status: true,
          message: "Question added successfully",
        });
      })
      .catch((err) => {
        res.status(400).send({
          status: false,
          message: "Bad format",
        });
      });
  } catch (e) {
    res.status(500).send({
      status: false,
      message: "Error while adding question",
    });
  }
});

// Get all questions with answers
router.get("/", async (req, res) => {
  try {
    await questionDB
      .aggregate([
        {
          $lookup: {
            from: "answers",
            localField: "_id",
            foreignField: "questionId",
            as: "allAnswers",
          },
        },
      ])
      .exec()
      .then((doc) => {
        res.status(200).send(doc);
      })
      .catch(() => {
        res.status(500).send({
          status: false,
          message: "Unable to get the question details",
        });
      });
  } catch (e) {
    res.status(500).send({
      status: false,
      message: "Unexpected error",
    });
  }
});

// Like/Unlike a question
router.put("/like/:id", async (req, res) => {
  const { userId } = req.body; // Get user ID from request body
  try {
    const question = await questionDB.findById(req.params.id);
    if (!question) {
      return res.status(404).json({ message: "Question not found" });
    }

    const hasLiked = question.likedUsers.get(userId);

    if (hasLiked) {
      // Unlike the post
      question.likes -= 1;
      question.likedUsers.delete(userId);
    } else {
      // Like the post
      question.likes += 1;
      question.likedUsers.set(userId, true);
    }

    await question.save();
    res.status(200).json({ likes: question.likes, likedUsers: question.likedUsers });
  } catch (error) {
    res.status(500).json({ message: "Error updating like", error });
  }
});
module.exports = router;
