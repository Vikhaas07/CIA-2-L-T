function startCountdown(seconds) {
  let remaining = seconds;

  const intervalId = setInterval(() => {
    console.log(`Time remaining: ${remaining}s`);
    if (remaining === 0) {
      clearInterval(intervalId);
    }
    remaining--;
  }, 1000);

  setTimeout(() => {
    console.log("Time's up!");
  }, (seconds + 1) * 1000);
}

startCountdown(5);
