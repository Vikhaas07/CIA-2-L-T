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
checkTimeLeftPromise(10)
  .then((result) => console.log(`Promise resolved with ${result}s left`))
  .catch((err) => console.log('Promise rejected:', err.message));
checkTimeLeftPromise(-3)
  .then((result) => console.log(`Promise resolved with ${result}s left`))
  .catch((err) => console.log('Promise rejected:', err.message));
module.exports = { checkTimeLeftCallback, checkTimeLeftPromise };
