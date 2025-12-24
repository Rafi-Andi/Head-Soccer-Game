const pauseMenu = document.getElementById("pause-menu");
const gameOverMenu = document.getElementById("game-over-menu");
const finalScoreText = document.getElementById("final-score");


const welcomeScreen = document.getElementById("welcome-screen");
const usernameInput = document.getElementById("username");
const playButton = document.getElementById("play-button");
const instructionModal = document.getElementById("instruction-modal");

const validateForm = () => {
    if (usernameInput.value.trim() !== "") {
        playButton.disabled = false;
        playButton.style.opacity = "1";
        playButton.style.cursor = "pointer";
    } else {
        playButton.disabled = true;
        playButton.style.opacity = "0.5";
        playButton.style.cursor = "not-allowed";
    }
};

const toggleInstructions = (show) => {
  const modal = document.getElementById("instruction-modal");
  modal.style.display = show ? "block" : "none";
  
  if(show) modal.style.zIndex = "200"; 
};



const characterMapping = {
    "Brazil": "Character 01 - Brazil",
    "England": "Character 02 - England",
    "Spain": "Character 03 - Spain",
    "Japan": "Character 04 - Japan",
    "Netherlands": "Character 05 - Netherlands",
    "Portugal": "Character 06 - Portugal",
    "Germany": "Character 07 - Germany",
    "Italy": "Character 08 - Italy"
};
const startGameFromMenu = () => {
    const selectedLevelTime = parseInt(document.getElementById("level-select").value);
    timerInSecond = selectedLevelTime; 

    ball = document.getElementById("ball-select").value;
    flagPlayer1 = document.getElementById("p1-country").value;
    flagPlayer2 = document.getElementById("p2-country").value;
    
    characterPlayer1 = characterMapping[flagPlayer1];
    characterPlayer2 = characterMapping[flagPlayer2];

    welcomeScreen.style.display = "none";
    canvas.style.display = "block";
    
    nextTimeUpdateTimer = 0; 
    
    inisialisasiImage();
    resumeGame(); 
};

const displayHistory = () => {
    const historyList = document.getElementById("history-list");
    const history = JSON.parse(localStorage.getItem("match_history")) || [];
    
    historyList.innerHTML = "";
    
    if (history.length === 0) {
        historyList.innerHTML = "<li>Belum ada pertandingan.</li>";
        return;
    }

    history.slice(-5).reverse().forEach(match => {
        const li = document.createElement("li");
        li.style.borderBottom = "1px solid rgba(255,255,255,0.2)";
        li.style.padding = "3px 0";
        li.textContent = `${match.player1} ${match.score1} - ${match.score2} ${match.player2}`;
        historyList.appendChild(li);
    });
};

window.onload = () => {
    displayHistory();
};