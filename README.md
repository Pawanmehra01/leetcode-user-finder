🚀 LeetCode User Metrics App

-> A web application that allows users to search for a LeetCode username and instantly view key coding statistics such as problem-solving progress and global ranking.



📌 Features:-
->🔍 Search any valid LeetCode username
->📊 Visual progress for:
->Easy problems
->Medium problems
->Hard problems
->🏆 Displays global ranking
->⚡Real-time data fetched from LeetCode
->🌐 Fully deployable web application


🛠️ Tech Stack
->Frontend
->HTML5
->CSS3
->Vanilla JavaScript
->Backend
->Node.js
->Express.js
->Fetch API
->LeetCode GraphQL API

Deployment:-
->Frontend: Static hosting
->Backend: Node.js server (Render / Railway / similar)


🧠 How It Works
->User enters a LeetCode username
->Frontend sends a request to the backend API

  BACKEND:
->Calls LeetCode’s GraphQL API
->Extracts user statistics
->Returns processed data as JSON

  FRONTEND:
->Updates circular progress indicators
->Displays ranking and total solved problems

📂 Project Structure
leetcode-metrics-app/
│
├── backend/
│   ├── server.js
│   ├── package.json
│
├── frontend/
│   ├── index.html
│   ├── script.js
│   ├── style.css
│
└── README.md

▶️ Running Locally
1️⃣ Clone the repository
git clone https://github.com/Pawanmehra01/Leetcode-Metrices.git
cd Leetcode-Metrices

2️⃣ Start Backend
cd backend
npm install
node server.js


Backend runs on:
http://localhost:3000


3️⃣ Open Frontend
Open frontend/index.html in your browser.



🚧 Limitations:-

->LeetCode does not provide an official public REST API
->Data depends on LeetCode GraphQL response availability
->Question totals are currently hardcoded

✨ Future Improvements

->Add acceptance rate
->Add recent submissions
->Add loading animations
->Improve UI/UX
->Cache API responses
