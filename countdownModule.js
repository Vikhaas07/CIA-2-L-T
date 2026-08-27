function startCountdown(seconds, onDone = () => {}) {
  let remaining = seconds;
  const intervalId = setInterval(() => {
    console.log(`Time remaining: ${remaining}s`);
    if (remaining === 0) {
      clearInterval(intervalId);
      onDone();
    }
    remaining--;
  }, 1000);
  return intervalId;
}

module.exports = { startCountdown };
