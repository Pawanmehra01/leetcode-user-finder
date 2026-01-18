document.addEventListener("DOMContentLoaded", function () {
    
    const searchButton = document.getElementById("search-button");
    const usernameInput = document.getElementById("user-input");

    const statsContainer = document.querySelector(".stats-container");

    const easyProgressBar = document.querySelector(".easy-progress");
    const mediumProgressBar = document.querySelector(".medium-progress");
    const hardProgressBar = document.querySelector(".Hard-progress");

    const easylabel = document.getElementById("easy-label");
    const mediumlabel = document.getElementById("medium-label");
    const hardlabel = document.getElementById("Hard-label");
    
    const cardStatsContainer = document.querySelector(".stats-card");

    
    //return true or false if user exist or not
    function validateUsername(username){
        if (username.trim() === "") {
            alert("username should not be empty");
            return false;
        }
        const regex = /^[a-zA-Z0-9_-]{1,30}$/;
      
        const isMatching = regex.test(username);
        if (!isMatching) {
            alert("invalid User Format");
            return false;
        }
        return true;
    }

    async function fetchUserdetails(username) {
        const url =  `http://localhost:3000/api/leetcode/${username}`;
        try {

            searchButton.textContent = "Searching...";
            searchButton.disabled = true;
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error("unbale to fetch the user details");
            }
            const parseddata = await response.json();
            console.log("Logging data:", parseddata);

            displayUserData(parseddata);
        }
        catch (error) {
            statsContainer.innerHTML =`<p>NO data found</p>`
        }
        finally {
            searchButton.textContent = "Search";
            searchButton.disabled = false;
        }
    }
    function updateProgress(solved , total , label ,circle){
        const progressdegree = (solved / total) * 100;
        circle.style.setProperty("--progress-degree",`${progressdegree}%`);
        label.textContent = `${solved}/${total}`;
    }
    // function displayUserData(parseddata) {
    //     const totalques = parseddata.totalQuestions;
    //     const EasyQues = parseddata.totalEasy;
    //     const HardQues = parseddata.totalHard;
    //     const MedQues = parseddata.totalMedium;

    //     const totalsolved = parseddata.totalSolved;
    //     const totalsolvedEasy = parseddata.easySolved;
    //     const totalsolvedHard = parseddata.hardSolved;
    //     const totalsolvedMed = parseddata.mediumSolved;
    //     // const acceptanceRate = parseddata.data.acceptanceRate;
        
    //     updateProgress(totalsolvedEasy, EasyQues, easylabel,
    //         easyProgressBar);
    //     updateProgress(totalsolvedHard, HardQues, hardlabel,
    //         hardProgressBar);
    //     updateProgress(totalsolvedMed, MedQues, mediumlabel,
    //         mediumProgressBar);
        
        
    //     const cardData = [
    //         { label: "Ranking", value: parseddata.ranking },
    //         { label: "Acceptance Rate", value: parseddata.acceptanceRate }
    //     ];
    //     console.log("card datta", cardData);
    //     cardStatsContainer.innerHTML = cardData.map(
    //         card => {
    //             return `
    //             <div class="card">
    //             <h4>${card.label}</h4>
    //             <p>${card.value}</p>
    //             </div>

    //         `;
    //         }).join("");
    //     //to remove the comma between slements we use join 
    //     //  as wihout join it converts data inside map into strings
        
    // }
function displayUserData(parseddata) {
  const totalsolvedEasy = parseddata.easySolved;
  const totalsolvedMedium = parseddata.mediumSolved;
  const totalsolvedHard = parseddata.hardSolved;

  // LeetCode question totals (hardcoded for now)
  const EasyQues = 800;
  const MedQues = 1600;
  const HardQues = 700;

  updateProgress(totalsolvedEasy, EasyQues, easylabel, easyProgressBar);
  updateProgress(totalsolvedMedium, MedQues, mediumlabel, mediumProgressBar);
  updateProgress(totalsolvedHard, HardQues, hardlabel, hardProgressBar);

  const cardData = [
    { label: "Ranking", value: parseddata.ranking },
    { label: "Total Solved", value: parseddata.totalSolved }
  ];

  cardStatsContainer.innerHTML = cardData.map(card => `
    <div class="card">
      <h4>${card.label}</h4>
      <p>${card.value}</p>
    </div>
  `).join("");
}
    searchButton.addEventListener('click', function () {
        
        const username = usernameInput.value;
        console.log("logging username:", username);
        if (validateUsername(username)) {
            fetchUserdetails(username);
        }

    })
})