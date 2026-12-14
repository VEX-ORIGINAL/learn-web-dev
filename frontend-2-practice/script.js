"use strict";

// Данные и форматирование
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

// Выбранный день хранится отдельно от месяца, который открыт в календаре.
const state = {
    today: null,
    currentYear: null,
    currentMonth: null,
    selectedDay: null,
    selectedTime: null,
    slots: []
};

const calendar = document.querySelector("#calendar-days");
const monthLabel = document.querySelector("#month-label");
const timeSlots = document.querySelector("#time-slots");
const visitSummary = document.querySelector("#visit-summary");
const continueButton = document.querySelector("#continue-button");
const reviewDialog = document.querySelector("#review-dialog");
const reviewDetails = document.querySelector("#review-details");

// Календарные даты представлены как полночь UTC, чтобы часовой пояс
// системы не сдвигал дни. Текущий день берётся по Москве.
function calendarDate(year, month, day = 1) {
    return new Date(Date.UTC(year, month, day));
}

function getSalonToday(now) {
    const parts = Object.fromEntries(
        salonDateFormat.formatToParts(now).map(({ type, value }) => [type, Number(value)])
    );
    return calendarDate(parts.year, parts.month - 1, parts.day);
}

function buildCalendarGrid(year, month) {
    const firstDay = (calendarDate(year, month).getUTCDay() + 6) % 7;
    const daysInMonth = calendarDate(year, month + 1, 0).getUTCDate();
    const cellCount = Math.ceil((firstDay + daysInMonth) / 7) * 7;

    return Array.from({ length: cellCount }, (_, index) => {
        const day = index - firstDay + 1;
        return day >= 1 && day <= daysInMonth ? calendarDate(year, month, day) : null;
    });
}

function getSlots(date) {
    // Демонстрационное расписание с разной занятостью по дням.
    const day = date.getUTCDate() + date.getUTCMonth() * 3;
    return times.map((time, index) => ({
        time,
        available: (day + index * 2) % 7 >= 2
    }));
}

function formatDay(date) {
    const text = dateFormat.format(date);
    return text[0].toUpperCase() + text.slice(1) + " " + date.getUTCFullYear();
}

// Отрисовка и обработчики
function renderCalendar() {
    const month = calendarDate(state.currentYear, state.currentMonth);
    const title = monthFormat.format(month);
    monthLabel.textContent = title[0].toUpperCase() + title.slice(1) + " " + state.currentYear;

    calendar.innerHTML = buildCalendarGrid(state.currentYear, state.currentMonth).map(date => {
        if (!date) return '<span aria-hidden="true"></span>';
        const day = date.getUTCDate();
        const selected = +date === +state.selectedDay;
        const currentDay = +date === +state.today ? ' aria-current="date"' : "";
        const disabled = date < state.today ? " disabled" : "";

        return `<button class="calendar-day" type="button" data-day="${day}"
            aria-label="${formatDay(date)}" aria-pressed="${selected}"${currentDay}${disabled}>${day}</button>`;
    }).join("");

    calendar.querySelectorAll("button:enabled").forEach(button => {
        button.addEventListener("click", onDayClick);
    });
}

function renderTimeSlots() {
    timeSlots.innerHTML = state.slots.map(({ time, available }) => {
        const label = available ? time : time + ", занято";
        const selected = time === state.selectedTime;

        return `<button class="time-slot" type="button" data-time="${time}"
            aria-label="${label}" aria-pressed="${selected}"${available ? "" : " disabled"}>${time}</button>`;
    }).join("");

    timeSlots.querySelectorAll("button:enabled").forEach(button => {
        button.addEventListener("click", onTimeSlotClick);
    });
}

function updateBottomBar() {
    const date = formatDay(state.selectedDay);
    const time = state.selectedTime || "выберите время";
    visitSummary.textContent = date + " • " + time;
    continueButton.disabled = state.selectedTime === null;
}

function onDayClick(event) {
    const day = Number(event.currentTarget.dataset.day);
    const date = calendarDate(state.currentYear, state.currentMonth, day);
    if (date < state.today || +date === +state.selectedDay) return;

    state.selectedDay = date;
    state.selectedTime = null;
    state.slots = getSlots(date);
    renderCalendar();
    renderTimeSlots();
    updateBottomBar();
    calendar.querySelector('[aria-pressed="true"]').focus();
}

function onTimeSlotClick(event) {
    const button = event.currentTarget;
    state.selectedTime = button.dataset.time;
    timeSlots.querySelector('[aria-pressed="true"]')?.setAttribute("aria-pressed", "false");
    button.setAttribute("aria-pressed", "true");
    updateBottomBar();
}

function changeMonth(offset) {
    const month = calendarDate(state.currentYear, state.currentMonth + offset);
    state.currentYear = month.getUTCFullYear();
    state.currentMonth = month.getUTCMonth();
    renderCalendar();
}

function setupMonthNavigation() {
    document.querySelector("#previous-month").addEventListener("click", () => changeMonth(-1));
    document.querySelector("#next-month").addEventListener("click", () => changeMonth(1));
}

// Инициализация
function init() {
    state.today = getSalonToday(new Date());
    state.selectedDay = state.today;
    state.currentYear = state.today.getUTCFullYear();
    state.currentMonth = state.today.getUTCMonth();
    state.slots = getSlots(state.selectedDay);

    renderCalendar();
    renderTimeSlots();
    updateBottomBar();
    setupMonthNavigation();

    continueButton.addEventListener("click", () => {
        reviewDetails.textContent = visitSummary.textContent;
        reviewDialog.showModal();
    });
}

document.addEventListener("DOMContentLoaded", init);
