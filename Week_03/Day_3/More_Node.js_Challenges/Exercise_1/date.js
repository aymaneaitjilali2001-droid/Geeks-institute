function timeUntilJanuary1st() {
  const now = new Date();

  const nextYear = now.getFullYear() + 1;
  const january1st = new Date(nextYear, 0, 1);

  const timeLeft = january1st - now;

  return timeLeft;
}

module.exports = { timeUntilJanuary1st };