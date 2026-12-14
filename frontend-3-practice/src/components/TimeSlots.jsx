export default function TimeSlots({ slots, selectedTime, onTimeSelect }) {
    return (
        <section className="picker-section time-section" aria-labelledby="time-heading">
            <div className="section-heading time-heading">
                <h2 className="section-title" id="time-heading">Время визита</h2>
                <p className="unavailable-key">
                    <span className="unavailable-sample" aria-hidden="true" />Занято
                </p>
            </div>
            <div className="time-slots" role="group" aria-label="Время визита">
                {slots.map(({ time, available }) => (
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
        </section>
    );
}
