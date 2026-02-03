const song = document.getElementById("song");

const messages = [
  "Ye mere sabse recent fav , hottest pic \n kya he item dikh rehe hai mere darling \n model no 1 ekdam 😘",
  "Ye to bhai itne salo me the funniest night \n full pagal dance itne time me \n pehele bar itna vc pe nachi \n abhi to iska in detailed video aana baki hai \n stay tuned 😂 ",
  "Ye vali hamari dating period ki pehele pehele pics jo hamne sat me li thi \n  yehe time peheli peheli kiss bhi ki thi and uski pic bhi li 😁",
  "Golden clubbing days yesehe bas sat sat \n sab kuch enjoy karna hai ❤️",
  "This is the unofficial husband/wife pic 😂💕 "
];

let readCount = 0;

/* NO BUTTON MOVE */
function moveNo() {
  const button = document.getElementById("no");

  const btnWidth = button.offsetWidth;
  const btnHeight = button.offsetHeight;

  const maxX = window.innerWidth - btnWidth - 10;
  const maxY = window.innerHeight - btnHeight - 10;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  button.style.position = "fixed";  
  button.style.left = x + "px";
  button.style.top = y + "px";
}


/* YES BUTTON CLICK */
function sayYes() {
  document.getElementById("page1").classList.add("hidden");
  document.getElementById("page2").classList.remove("hidden");
  song.play();

  setTimeout(() => {
    document.getElementById("page2").classList.add("hidden");
    document.getElementById("page3").classList.remove("hidden");
  }, 3000);
}

/* IMAGE MESSAGE */
function showMessage(index) {
  document.getElementById("page3").classList.add("hidden");
  document.getElementById("messageBox").classList.remove("hidden");
  document.getElementById("messageText").innerText = messages[index];
  readCount++;
}

/* BACK BUTTON */
function backToImages() {
  document.getElementById("messageBox").classList.add("hidden");

  if (readCount >= 5) {
    document.getElementById("finalPage").classList.remove("hidden");
  } else {
    document.getElementById("page3").classList.remove("hidden");
  }
}
