import { fetchAllUserData } from "../services/codeforcesAPI.js";
import {
  getBasicUserStats,
  getProblemRatingDistribution,
  getTopicAnalysis,
  getStruggleProblems,
} from "../services/dataProcessor.js";

export const analyzeUser = async (req, res) => {
  const { handle } = req.params;
  try {
    const userData = await fetchAllUserData(handle);
    const basicStats = getBasicUserStats(userData);
    const ratingDistribution = getProblemRatingDistribution(
      userData.submissions,
    );
    const topicAnalysis = getTopicAnalysis(userData.submissions);
    const struggleProblems = getStruggleProblems(userData.submissions);
    res.json({
      basicStats,
      ratingDistribution,
      topicAnalysis,
      struggleProblems,
    });
  } catch (error) {
    res
      .status(error.message === "User not found" ? 404 : 500)
      .json({ error: error.message });
  }
};
