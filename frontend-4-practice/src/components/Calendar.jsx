import { buildCalendarGrid, formatDay, formatMonth } from "../utils/date.js";

const weekdays = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

export default function Calendar({ year, month, today, selectedDay, onMonthChange, onDaySelect }) {
    const dates = buildCalendarGrid(year, month);

    return (
        <section className="picker-section" aria-labelledby="date-heading">
            <div className="section-heading">
                <h2 className="section-title" id="date-heading">Дата визита</h2>
                <div className="month-controls">
                    <button
                        className="month-arrow"
                        type="button"
                        aria-label="Предыдущий месяц"
                        onClick={() => onMonthChange(-1)}
                    >‹</button>
                    <p className="month-label" aria-live="polite">{formatMonth(year, month)}</p>
                    <button
                        className="month-arrow"
                        type="button"
                        aria-label="Следующий месяц"
                        onClick={() => onMonthChange(1)}
                    >›</button>
                </div>
            </div>
            <div className="calendar-weekdays" aria-hidden="true">
                {weekdays.map(day => <span key={day}>{day}</span>)}
            </div>
            <div className="calendar-days" role="group" aria-label="Дни месяца">
                {dates.map((date, index) => {
                    if (!date) return <span key={`empty-${index}`} aria-hidden="true" />;

                    return (
                        <button
                            key={date.toISOString()}
                            className="calendar-day"
                            type="button"
                            aria-label={formatDay(date)}
                            aria-pressed={+date === +selectedDay}
                            aria-current={+date === +today ? "date" : undefined}
                            disabled={date < today}
                            onClick={() => onDaySelect(date)}
                        >
                            {date.getUTCDate()}
                        </button>
                    );
                })}
            </div>
        </section>
    );
}
