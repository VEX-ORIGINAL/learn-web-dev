const salonTimeZone = "Europe/Moscow";
const times = [
    "10:00", "10:45", "11:30", "12:15", "13:00", "13:45",
    "14:30", "15:15", "16:00", "16:45", "17:30", "18:15"
];
const salonDateFormat = new Intl.DateTimeFormat("ru-RU", {
    timeZone: salonTimeZone, year: "numeric", month: "numeric", day: "numeric"
});
const monthFormat = new Intl.DateTimeFormat("ru-RU", { timeZone: "UTC", month: "long" });
const dateFormat = new Intl.DateTimeFormat("ru-RU", {
    timeZone: "UTC", weekday: "long", day: "numeric", month: "long"
});

// Календарные даты представлены как полночь UTC, чтобы часовой пояс
// системы не сдвигал дни. Текущий день берётся по Москве.
export function calendarDate(year, month, day = 1) {
    return new Date(Date.UTC(year, month, day));
}

export function getSalonToday(now) {
    const parts = Object.fromEntries(
        salonDateFormat.formatToParts(now).map(({ type, value }) => [type, Number(value)])
    );
    return calendarDate(parts.year, parts.month - 1, parts.day);
}

export function buildCalendarGrid(year, month) {
    const firstDay = (calendarDate(year, month).getUTCDay() + 6) % 7;
    const daysInMonth = calendarDate(year, month + 1, 0).getUTCDate();
    const cellCount = Math.ceil((firstDay + daysInMonth) / 7) * 7;

    return Array.from({ length: cellCount }, (_, index) => {
        const day = index - firstDay + 1;
        return day >= 1 && day <= daysInMonth ? calendarDate(year, month, day) : null;
    });
}

export function getSlots(date) {
    // Демонстрационное расписание с разной занятостью по дням.
    const day = date.getUTCDate() + date.getUTCMonth() * 3;
    return times.map((time, index) => ({
        time,
        available: (day + index * 2) % 7 >= 2
    }));
}

export function formatDay(date) {
    const text = dateFormat.format(date);
    return text[0].toUpperCase() + text.slice(1) + " " + date.getUTCFullYear();
}

export function formatMonth(year, month) {
    const text = monthFormat.format(calendarDate(year, month));
    return text[0].toUpperCase() + text.slice(1) + " " + year;
}
