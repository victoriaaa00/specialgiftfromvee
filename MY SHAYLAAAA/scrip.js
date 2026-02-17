// Target date for Josh's birthday (July 11, 2025)
const targetDate = new Date("July 11, 2025 00:00:00").getTime();

const countdown = () => {
  const now = new Date().getTime();
  const timeLeft = targetDate - now;

  // Time calculations
  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

  // Update countdown
  document.getElementById("days").textContent = days.toString().padStart(2, '0');
  document.getElementById("hours").textContent = hours.toString().padStart(2, '0');
  document.getElementById("minutes").textContent = minutes.toString().padStart(2, '0');
  document.getElementById("seconds").textContent = seconds.toString().padStart(2, '0');

  // Countdown end
  if (timeLeft < 0) {
    clearInterval(timer);
    document.querySelector(".countdown").innerHTML = "<h2>🎉 Happy Birthday Josh! 🎉</h2>";
  }
};

// Run countdown every second
const timer = setInterval(countdown, 1000);