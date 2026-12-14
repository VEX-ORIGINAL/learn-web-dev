export default function BookingSummary() {
    return (
        <aside className="booking-summary" aria-labelledby="summary-heading">
            <h2 className="summary-title" id="summary-heading">Ваша запись</h2>
            <dl className="summary-list">
                <div className="summary-row">
                    <dt>Услуга</dt>
                    <dd>Мужская стрижка</dd>
                </div>
                <div className="summary-row">
                    <dt>Длительность</dt>
                    <dd>45 минут</dd>
                </div>
            </dl>
            <div className="summary-total">
                <span>Итого</span>
                <strong>1 500 ₽</strong>
            </div>
        </aside>
    );
}
