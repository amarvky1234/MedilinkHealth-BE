const convertTo24Hour = require("../utils/timeConverter");

const validateDoctorSchedule = (doctor, appointmentDate, appointmentTime) => {
    // Check Working Day
    const day = new Date(appointmentDate).toLocaleDateString("en-US", {
        weekday: "long",
        timeZone: "Asia/Kolkata"
    });

    if (!doctor.workingDays.includes(day)) {
        return {
            success: false,
            message: `Doctor is not available on ${day}.`
        };
    }

    // Check Working Hours
    const time24 = convertTo24Hour(appointmentTime);

    if (
        time24 < doctor.workingHours.start ||
        time24 >= doctor.workingHours.end
    ) {
        return {
            success: false,
            message: "Doctor is not available during working hours."
        };
    }

    // Check Break Time
    for (const breakTime of doctor.breaks) {
        if (
            time24 >= breakTime.start &&
            time24 < breakTime.end
        ) {
            return {
                success: false,
                message: "Doctor is on a break."
            };
        }
    }
    return {
        success: true
    };
};

module.exports = {
    validateDoctorSchedule
};