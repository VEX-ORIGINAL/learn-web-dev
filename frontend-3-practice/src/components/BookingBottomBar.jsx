export default function BookingBottomBar({ formattedDay, selectedTime, onContinue }) {
    return (
        <section className="bottom-bar" aria-labelledby="selection-heading">
            <div>
                <h2 className="selection-heading" id="selection-heading">Выбранное время</h2>
                <p className="visit-summary" aria-live="polite">
                    {formattedDay} • {selectedTime ?? "выберите время"}
                </p>
            </div>
            <button className="continue-button" type="button" disabled={selectedTime === null} onClick={onContinue}>
                Далее <span className="button-arrow" aria-hidden="true">→</span>
            </button>
        </section>
    );
}
