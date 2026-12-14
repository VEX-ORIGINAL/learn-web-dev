import { useEffect, useState } from "react";
import { fetchToday } from "./api.js";
import BookingPicker from "./components/BookingPicker.jsx";
import BookingSummary from "./components/BookingSummary.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import SiteHeader from "./components/SiteHeader.jsx";
import { calendarDate } from "./utils/date.js";

export default function App() {
    const [todayRequest, setTodayRequest] = useState({ status: "loading" });

    useEffect(() => {
        const controller = new AbortController();

        async function loadToday() {
            try {
                const { year, month, day } = await fetchToday(controller.signal);
                if (controller.signal.aborted) return;
                setTodayRequest({ status: "success", date: calendarDate(year, month, day) });
            } catch {
                if (controller.signal.aborted) return;
                setTodayRequest({ status: "error" });
            }
        }

        loadToday();
        return () => controller.abort();
    }, []);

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
                    {todayRequest.status === "success" ? (
                        <BookingPicker today={todayRequest.date} />
                    ) : (
                        <section className="appointment-picker picker-section" aria-label="Календарь">
                            {todayRequest.status === "error" ? (
                                <p className="request-error" role="alert">
                                    Не удалось загрузить календарь. Обновите страницу и попробуйте ещё раз.
                                </p>
                            ) : (
                                <p className="request-status" role="status">Загрузка…</p>
                            )}
                        </section>
                    )}
                    <BookingSummary />
                </div>
            </main>
            <SiteFooter />
        </>
    );
}
