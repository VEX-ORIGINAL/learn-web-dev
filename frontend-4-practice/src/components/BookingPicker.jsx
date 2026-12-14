import { useEffect, useRef, useState } from "react";
import { fetchSlots } from "../api.js";
import { calendarDate, formatDay } from "../utils/date.js";
import BookingBottomBar from "./BookingBottomBar.jsx";
import Calendar from "./Calendar.jsx";
import TimeSlots from "./TimeSlots.jsx";

export default function BookingPicker({ today }) {
    const [visibleMonth, setVisibleMonth] = useState(() => (
        calendarDate(today.getUTCFullYear(), today.getUTCMonth())
    ));
    const [selectedDay, setSelectedDay] = useState(today);
    const [selectedTime, setSelectedTime] = useState(null);
    const [slotsResult, setSlotsResult] = useState(null);
    const reviewDialog = useRef(null);
    const formattedDay = formatDay(selectedDay);

    // Результат относится к конкретному выбору, даже при переходе A → B → A.
    const slotsRequest = slotsResult?.day === selectedDay ? slotsResult : { status: "loading" };

    useEffect(() => {
        const controller = new AbortController();
        const requestedDate = {
            day: selectedDay.getUTCDate(),
            month: selectedDay.getUTCMonth(),
            year: selectedDay.getUTCFullYear()
        };

        async function loadSlots() {
            try {
                const { date, slots } = await fetchSlots(requestedDate, controller.signal);
                if (controller.signal.aborted) return;

                if (date.day !== requestedDate.day || date.month !== requestedDate.month ||
                    date.year !== requestedDate.year) {
                    throw new Error("Дата ответа не совпадает с запрошенной");
                }

                setSlotsResult({ status: "success", day: selectedDay, slots });
            } catch {
                if (controller.signal.aborted) return;
                setSlotsResult({ status: "error", day: selectedDay });
            }
        }

        loadSlots();
        return () => controller.abort();
    }, [selectedDay]);

    function changeMonth(offset) {
        setVisibleMonth(month => calendarDate(month.getUTCFullYear(), month.getUTCMonth() + offset));
    }

    function selectDay(date) {
        if (date < today || +date === +selectedDay) return;

        setSelectedDay(date);
        setSelectedTime(null);
    }

    return (
        <div className="appointment-picker">
            <Calendar
                year={visibleMonth.getUTCFullYear()}
                month={visibleMonth.getUTCMonth()}
                today={today}
                selectedDay={selectedDay}
                onMonthChange={changeMonth}
                onDaySelect={selectDay}
            />
            <TimeSlots request={slotsRequest} selectedTime={selectedTime} onTimeSelect={setSelectedTime} />
            <BookingBottomBar
                formattedDay={formattedDay}
                selectedTime={selectedTime}
                onContinue={() => reviewDialog.current.showModal()}
            />
            <dialog className="review-dialog" ref={reviewDialog} aria-labelledby="review-heading">
                <h2 className="section-title" id="review-heading">Проверьте данные записи</h2>
                <p className="review-details">{formattedDay} • {selectedTime}</p>
                <p className="review-note">Запись пока не оформлена.</p>
                <form method="dialog">
                    <button className="review-close" type="submit" autoFocus>Вернуться к выбору</button>
                </form>
            </dialog>
        </div>
    );
}
