const express = require("express");
const cors = require("cors");


const app = express();
app.use(cors());

app.get("/api/leetcode/:username", async (req, res) => {
  const { username } = req.params;

  const query = `
    query userProfile($username: String!) {
      matchedUser(username: $username) {
        username
        profile {
          ranking
        }
        submitStatsGlobal {
          acSubmissionNum {
            difficulty
            count
          }
        }
      }
    }
  `;

  try {
    const response = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Referer": "https://leetcode.com",
        
      },
      body: JSON.stringify({
        query,
        variables: { username }
      })
    });

    const data = await response.json();
    console.log(JSON.stringify(data, null, 2));

    if (!data.data || !data.data.matchedUser) {
      return res.status(404).json({ error: "User not found on LeetCode" });
    }

    const stats = data.data.matchedUser.submitStatsGlobal.acSubmissionNum;

    const easy = stats.find(s => s.difficulty === "Easy")?.count || 0;
    const medium = stats.find(s => s.difficulty === "Medium")?.count || 0;
    const hard = stats.find(s => s.difficulty === "Hard")?.count || 0;

    res.json({
      username: data.data.matchedUser.username,
      ranking: data.data.matchedUser.profile.ranking,
      easySolved: easy,
      mediumSolved: medium,
      hardSolved: hard,
      totalSolved: easy + medium + hard
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "LeetCode API failed" });
  }
});

app.listen(3000, () => {
  console.log("Backend running on port 3000");
});
