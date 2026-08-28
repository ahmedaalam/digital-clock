let timeEl = document.getElementById("time");
let dateEl = document.getElementById("date");

function updateClock() {
  let now = new Date();

  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  // AM/PM
  let ampm = hours >= 12 ? "PM" : "AM";

  // Convert to 12-hour format
  hours = hours % 12 || 12;

  // Add leading zero
  hours = hours < 10 ? "0" + hours : hours;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  // Fade animation
  timeEl.classList.add("fade");

  setTimeout(() => {
    timeEl.textContent = `${hours}:${minutes}:${seconds} ${ampm}`;
    timeEl.classList.remove("fade");
  }, 200);

  // Date
  let options = {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  };
  dateEl.textContent = now.toLocaleDateString(undefined, options);

  // 🌗 Change background based on time
  if (now.getHours() >= 6 && now.getHours() < 18) {
    document.body.style.background = "#f9fafb";
    document.body.style.color = ""; // reset night text color
    document.querySelector(".card").style.background = "#ffffff"; // reset card
  } else {
    document.body.style.background = "#131419";
    document.body.style.color = "#00F9FF";
    document.querySelector(".card").style.background = "#131419";
  }
}

// Run every second
setInterval(updateClock, 1000);

// Run immediately
updateClock();
