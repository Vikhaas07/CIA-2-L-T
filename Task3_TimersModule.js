
function basicSetIntervalCountdown(startSeconds) {
  let n = startSeconds;
  const id = setInterval(() => {
    console.log(n);
    if (n <= 0) {
      clearInterval(id);
      console.log('Countdown finished.');
    }
    n--;
  }, 1000);
}

basicSetIntervalCountdown(5);
