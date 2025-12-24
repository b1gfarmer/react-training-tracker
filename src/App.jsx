import { useState } from 'react';

function App() {
  const [date, setDate] = useState('');
  const [distance, setDistance] = useState('');
  const [trainings, setTrainings] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!date || !distance) {
      return;
    }

    setTrainings((prev) => {
      const existing = prev.find((item) => item.date === date);

      let updated;

      if (existing) {
        
        updated = prev.map((item) =>
          item.date === date
            ? { ...item, distance: item.distance + Number(distance) }
            : item
        );
      } else {
        
        updated = [
          ...prev,
          { date, distance: Number(distance) }
        ];
      }

      return updated.sort(
        (a, b) => new Date(b.date) - new Date(a.date)
      );
    });

    setDate('');
    setDistance('');
  };

  const handleRemove = (date) => {
    setTrainings((prev) =>
      prev.filter((item) => item.date !== date)
    );
  };

  return (
    <div className="page">
      <form className="form" onSubmit={handleSubmit}>
        <div className="field">
          <label>Дата (ДД.ММ.ГГ)</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div className="field">
          <label>Пройдено км</label>
          <input
            type="number"
            step="0.1"
            value={distance}
            onChange={(e) => setDistance(e.target.value)}
          />
        </div>

        <button type="submit">OK</button>
      </form>

      <div className="table">
        <div className="table-header">
          <span>Дата (ДД.ММ.ГГ)</span>
          <span>Пройдено км</span>
          <span>Действия</span>
        </div>

        {trainings.map((item, index) => (
          <div className="table-row" key={index}>
            <span>{item.date}</span>
            <span>{item.distance}</span>
            <span
              style={{ cursor: 'pointer' }}
              onClick={() => handleRemove(item.date)}
            >
              ✘
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
