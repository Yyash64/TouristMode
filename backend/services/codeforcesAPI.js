import axios from "axios";

const BASE_URL = "https://codeforces.com/api";

export const getUserInfo = async (handle) => {
  try {
    const response = await axios.get(`${BASE_URL}/user.info?handles=${handle}`);
    if (response.data.status !== "OK") {
      throw new Error("Failed to fetch user info");
    }
    return response.data.result[0];
  } catch (error) {
    if (error.response?.status === 400) {
      throw new Error("Invalid user handle");
    }
    throw new Error("Failed to fetch user info: " + error.message);
  }
};

export const getUserRatingHistory = async (handle) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/user.rating?handle=${handle}`,
    );
    if (response.data.status !== "OK") {
      throw new Error("Failed to fetch user rating history");
    }
    return response.data.result;
  } catch (error) {
    if (error.response?.status === 400) {
      throw new Error("Invalid user handle");
    }
    throw new Error("Failed to fetch user rating history: " + error.message);
  }
};

export const fetchAllUserData = async (handle) => {
  try {
    const [userInfo, ratingHistory, submissions] = await Promise.all([
      getUserInfo(handle),
      getUserRatingHistory(handle),
      getUserSubmissions(handle),
    ]);
    console.log(
      `✅ Fetched: ${submissions.length} submissions, ${ratingHistory.length} contests`,
    );
    return {
      userInfo,
      ratingHistory,
      submissions,
    };
  } catch (error) {
    throw new Error("Failed to fetch user data: " + error.message);
  }
};

export const getUserSubmissions = async (handle) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/user.status?handle=${handle}`,
    );
    if (response.data.status !== "OK") {
      throw new Error("Failed to fetch user submissions");
    }
    return response.data.result;
  } catch (error) {
    if (error.response?.status === 400) {
      throw new Error("Invalid user handle");
    }
    throw new Error("Failed to fetch user submissions: " + error.message);
  }
};
