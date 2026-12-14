export default function TimeSlots({ request, selectedTime, onTimeSelect }) {
    let content;

    if (request.status === "loading") {
        content = <p className="request-status" role="status">Загрузка слотов…</p>;
    } else if (request.status === "error") {
        content = (
            <p className="request-error" role="alert">
                Не удалось загрузить время на эту дату. Выберите другой день или обновите страницу.
            </p>
        );
    } else if (request.slots.length === 0) {
        content = <p className="request-status" role="status">На эту дату нет слотов.</p>;
    } else {
        content = (
            <div className="time-slots" role="group" aria-label="Время визита">
                {request.slots.map(({ time, available }) => (
                    <button
                        key={time}
                        className="time-slot"
                        type="button"
                        aria-label={available ? time : `${time}, занято`}
                        aria-pressed={time === selectedTime}
                        disabled={!available}
                        onClick={() => onTimeSelect(time)}
                    >
                        {time}
                    </button>
                ))}
            </div>
        );
    }

    return (
        <section className="picker-section time-section" aria-labelledby="time-heading">
            <div className="section-heading time-heading">
                <h2 className="section-title" id="time-heading">Время визита</h2>
                {request.status === "success" && request.slots.length > 0 && (
                    <p className="unavailable-key">
                        <span className="unavailable-sample" aria-hidden="true" />Занято
                    </p>
                )}
            </div>
            <div className="slots-content">{content}</div>
        </section>
    );
}
