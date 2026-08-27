const EventEmitter = require('events');
const countdownEmitter = new EventEmitter();
countdownEmitter.on('timeUp', () => {
  console.log('Notification: Time is up!');
});
function startCountdown(seconds) {
  let remaining = seconds;
  const intervalId = setInterval(() => {
    console.log(`Time remaining: ${remaining}s`);
    if (remaining === 0) {
      clearInterval(intervalId);
      countdownEmitter.emit('timeUp');
    }
    remaining--;
  }, 1000);
}
startCountdown(3);