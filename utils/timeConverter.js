function convertTo24Hour(time12) {

    const [time, period] = time12.split(" ");

    let [hours, minutes] = time.split(":");

    hours = parseInt(hours);

    if (period === "PM" && hours !== 12) {
        hours += 12;
    }

    if (period === "AM" && hours === 12) {
        hours = 0;
    }

    return `${hours.toString().padStart(2, "0")}:${minutes}`;
}

module.exports = convertTo24Hour;