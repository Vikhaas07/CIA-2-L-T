const args = process.argv.slice(2); // argv[0]=node path, argv[1]=script path
const durationArg = parseInt(args[0], 10);
const duration = Number.isNaN(durationArg) ? 5 : durationArg;

console.log(`Starting countdown for ${duration}s. Type "cancel" + Enter to stop early.`);

let remaining = duration;
const intervalId = setInterval(() => {
  console.log(`Time remaining: ${remaining}s`);
  if (remaining === 0) {
    clearInterval(intervalId);
    console.log("Time's up!");
    process.exit(0);
  }
  remaining--;
}, 1000);

process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => {
  const input = chunk.toString().trim().toLowerCase();
  if (input === 'cancel') {
    clearInterval(intervalId);
    console.log('Countdown cancelled by user.');
    process.exit(0);
  }
});
