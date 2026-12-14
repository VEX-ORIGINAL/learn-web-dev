const salonDateFormat = new Intl.DateTimeFormat("ru-RU", {
    timeZone: "Europe/Moscow", year: "numeric", month: "numeric", day: "numeric"
});
const times = [
    "10:00", "10:45", "11:30", "12:15", "13:00", "13:45",
    "14:30", "15:15", "16:00", "16:45", "17:30", "18:15"
];

function makeSlots(occupiedTimes) {
    return times.map(time => ({ time, available: !occupiedTimes.includes(time) }));
}

export const database = {
    get today() {
        const parts = Object.fromEntries(
            salonDateFormat.formatToParts(new Date()).map(({ type, value }) => [type, Number(value)])
        );
        return { day: parts.day, month: parts.month - 1, year: parts.year };
    },
    slotsEvenDay: makeSlots(["11:30", "13:45", "17:30"]),
    slotsOddDay: makeSlots(["10:00", "12:15", "15:15", "18:15"])
};
