
function nextHoliday() {
    const today = new Date();

   
    const holidayName = "New Year's Day";
    const holidayDate = new Date(today.getFullYear() + 1, 0, 1);

    const difference = holidayDate - today;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );
    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );
    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    return {
        today: today,
        holiday: holidayName,
        timeLeft: `${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds`
    };
}

module.exports = { nextHoliday };