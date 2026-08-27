function checkTimeLeftCallback(seconds, callback) {
  setTimeout(() => {
    if (seconds < 0) {
      return callback(new Error('Countdown duration cannot be negative'));
    }
    callback(null, seconds);
  }, 500);
}
function checkTimeLeftPromise(seconds) {
  return new Promise((resolve, reject) => {
    checkTimeLeftCallback(seconds, (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
}
async function runCountdownAsync(seconds) {
  try {
    const result = await checkTimeLeftPromise(seconds);
    console.log(`runCountdownAsync: ${result}s left`);
    return result;
  } catch (err) {
    console.log('runCountdownAsync caught an error:', err.message);
  }
}
runCountdownAsync(8);
runCountdownAsync(-5);
