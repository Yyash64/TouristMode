export const getBasicUserStats = (userData) => {
  const { userInfo, ratingHistory, submissions } = userData;
  const acceptedSubmissions = submissions.filter((s) => s.verdict === "OK");

  // Count unique problems
  const uniqueProblems = new Set();
  acceptedSubmissions.forEach((sub) => {
    const problemId = `${sub.problem.contestId}${sub.problem.index}`;
    uniqueProblems.add(problemId);
  });

  const totalSolved = uniqueProblems.size;
  const totalSubmissions = submissions.length;
  const accuracy =
    totalSubmissions > 0
      ? ((totalSolved / totalSubmissions) * 100).toFixed(1)
      : 0;

  // Get rating info
  const currentRating = userInfo.rating || 0;
  const maxRating = userInfo.maxRating || 0;
  const rank = userInfo.rank || "unrated";

  return {
    username: userInfo.handle,
    currentRating,
    maxRating,
    rank,
    totalSolved,
    totalSubmissions,
    accuracy: parseFloat(accuracy),
    contestsParticipated: ratingHistory.length,
    contribution: userInfo.contribution || 0,
    friendCount: userInfo.friendOfCount || 0,
    registrationTime: userInfo.registrationTimeSeconds,
    lastOnlineTime: userInfo.lastOnlineTimeSeconds,
  };
};

export const getProblemRatingDistribution = (submissions) => {
  const distribution = {};
  const seenProblems = new Set(); 

  submissions.forEach((sub) => {
    if (sub.verdict !== "OK") return;
    const problemId = `${sub.problem.contestId}${sub.problem.index}`;
    if (seenProblems.has(problemId)) return;
    const rating = sub.problem.rating;
    if (!rating) return;
    seenProblems.add(problemId);
    const bucket = Math.floor(rating / 100) * 100;
    distribution[bucket] = (distribution[bucket] || 0) + 1;
  });

  return distribution;
};
export const getTopicAnalysis = (submissions) => {
  const topicStats = {};
  const seenProblems = new Set();

  submissions.forEach((sub) => {
    if (sub.verdict !== "OK") return;

    const problemId = `${sub.problem.contestId}${sub.problem.index}`;
    if (seenProblems.has(problemId)) return;
    seenProblems.add(problemId);

    sub.problem.tags.forEach((tag) => {
      if (!topicStats[tag]) {
        topicStats[tag] = {
          count: 0,
          totalRating: 0,
          ratedProblems: 0,
        };
      }
      topicStats[tag].count++;
      
      if (sub.problem.rating) {
        topicStats[tag].totalRating += sub.problem.rating;
        topicStats[tag].ratedProblems++;
      }
    });
  });

  // Calculate Average Rating per Tag (Skill Level per Topic)
  Object.keys(topicStats).forEach((tag) => {
    const stats = topicStats[tag];
    stats.avgRating = stats.ratedProblems > 0 
      ? Math.round(stats.totalRating / stats.ratedProblems) 
      : 0;
  });

  return topicStats;
};
export const getStruggleProblems = (submissions) => {
  const attemptsMap = {};

  submissions.forEach((sub) => {
    const problemId = `${sub.problem.contestId}${sub.problem.index}`;
    if (!attemptsMap[problemId]) {
      attemptsMap[problemId] = { 
        attempts: 0, 
        solved: false, 
        name: sub.problem.name,
        rating: sub.problem.rating 
      };
    }

    attemptsMap[problemId].attempts++;
    if (sub.verdict === "OK") {
      attemptsMap[problemId].solved = true;
    }
  });
  return Object.values(attemptsMap).filter(p => p.attempts >= 4);
};