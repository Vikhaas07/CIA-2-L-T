const { startCountdown } = require('./countdownModule');
console.log('Countdown App Ready (logic loaded from local module)');
startCountdown(4, () => {
  console.log("Time's up!");
});
