
setTimeout(() => {
  console.log('Timer fired after 2s (ran in the background)');
}, 2000);

console.log('This prints immediately, before the timer above fires');
