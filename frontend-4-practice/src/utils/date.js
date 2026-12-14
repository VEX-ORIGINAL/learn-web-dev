const monthFormat = new Intl.DateTimeFormat("ru-RU", { timeZone: "UTC", month: "long" });
const dateFormat = new Intl.DateTimeFormat("ru-RU", {
    timeZone: "UTC", weekday: "long", day: "numeric", month: "long"
});

// Календарные даты представлены как полночь UTC, чтобы часовой пояс
// системы не сдвигал дни. Текущий день берётся с сервера.
export function calendarDate(year, month, day = 1) {
    return new Date(Date.UTC(year, month, day));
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

export function formatDay(date) {
    const text = dateFormat.format(date);
    return text[0].toUpperCase() + text.slice(1) + " " + date.getUTCFullYear();
}

export function formatMonth(year, month) {
    const text = monthFormat.format(calendarDate(year, month));
    return text[0].toUpperCase() + text.slice(1) + " " + year;
}
