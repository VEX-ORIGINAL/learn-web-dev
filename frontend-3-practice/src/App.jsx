import { useRef, useState } from "react";
import BookingBottomBar from "./components/BookingBottomBar.jsx";
import BookingSummary from "./components/BookingSummary.jsx";
import Calendar from "./components/Calendar.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import SiteHeader from "./components/SiteHeader.jsx";
import TimeSlots from "./components/TimeSlots.jsx";
import { calendarDate, formatDay, getSalonToday, getSlots } from "./utils/date.js";

export default function App() {
    const [today] = useState(() => getSalonToday(new Date()));
    const [currentYear, setCurrentYear] = useState(() => today.getUTCFullYear());
    const [currentMonth, setCurrentMonth] = useState(() => today.getUTCMonth());
    const [selectedDay, setSelectedDay] = useState(today);
    const [selectedTime, setSelectedTime] = useState(null);
    const [slots, setSlots] = useState(() => getSlots(today));
    const reviewDialog = useRef(null);
    const formattedDay = formatDay(selectedDay);

    function changeMonth(offset) {
        const month = calendarDate(currentYear, currentMonth + offset);
        setCurrentYear(month.getUTCFullYear());
        setCurrentMonth(month.getUTCMonth());
    }

    function selectDay(date) {
        if (date < today || +date === +selectedDay) return;

        setSelectedDay(date);
        setSelectedTime(null);
        setSlots(getSlots(date));
    }

    return (
        <>
            <SiteHeader />
            <main className="shell booking-main">
                <nav className="booking-progress" aria-label="Этапы записи">
                    <ol className="steps">
                        <li className="step step-complete">
                            <span className="step-marker" aria-hidden="true">✓</span>Услуги
                        </li>
                        <li className="step step-current" aria-current="step">
                            <span className="step-marker" aria-hidden="true">2</span>Дата и время
                        </li>
                        <li className="step">
                            <span className="step-marker" aria-hidden="true">3</span>Подтверждение
                        </li>
                    </ol>
                </nav>
                <div className="page-intro">
                    <h1 className="page-title">Выберите дату и время</h1>
                    <p className="page-description">Когда вам удобно прийти на стрижку?</p>
                </div>
                <div className="booking-layout">
                    <div className="appointment-picker">
                        <Calendar
                            year={currentYear}
                            month={currentMonth}
                            today={today}
                            selectedDay={selectedDay}
                            onMonthChange={changeMonth}
                            onDaySelect={selectDay}
                        />
                        <TimeSlots slots={slots} selectedTime={selectedTime} onTimeSelect={setSelectedTime} />
                        <BookingBottomBar
                            formattedDay={formattedDay}
                            selectedTime={selectedTime}
                            onContinue={() => reviewDialog.current.showModal()}
                        />
                    </div>
                    <BookingSummary />
                </div>
            </main>
            <SiteFooter />
            <dialog className="review-dialog" ref={reviewDialog} aria-labelledby="review-heading">
                <h2 className="section-title" id="review-heading">Проверьте данные записи</h2>
                <p className="review-details">{formattedDay} • {selectedTime}</p>
                <p className="review-note">Запись пока не оформлена.</p>
                <form method="dialog">
                    <button className="review-close" type="submit" autoFocus>Вернуться к выбору</button>
                </form>
            </dialog>
        </>
    );
}
