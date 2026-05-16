import React, { useState, useEffect } from 'react';

// База данных произведений (имитация API)
const worksData = [
  { id: 1, title: "Джамиля", year: 1958, theme: "Любовь", description: "История о силе чувств и праве на выбор." },
  { id: 2, title: "Первый учитель", year: 1962, theme: "Просвещение", description: "О борьбе со старыми догмами ради будущего." },
  { id: 3, title: "Материнское поле", year: 1963, theme: "Война", description: "Глубокий диалог женщины с землей о судьбе и потерях." },
  { id: 4, title: "Плаха", year: 1986, theme: "Философия", description: "Острый роман о морали, вере и экологии." }
];

const AitmatovApp = () => {
  const [filter, setFilter] = useState('Все');
  const [search, setSearch] = useState('');

  // Логика фильтрации
  const filteredWorks = worksData.filter(work => {
    const matchesFilter = filter === 'Все' || work.theme === filter;
    const matchesSearch = work.title.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Чынгыз Айтматов: Наследие</h1>
        <p style={styles.subtitle}>Интерактивный путеводитель по творчеству</p>
      </header>

      <section style={styles.controls}>
        <input 
          type="text" 
          placeholder="Поиск произведения..." 
          style={styles.input}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select style={styles.select} onChange={(e) => setFilter(e.target.value)}>
          <option value="Все">Все темы</option>
          <option value="Любовь">Любовь</option>
          <option value="Просвещение">Просвещение</option>
          <option value="Война">Война</option>
          <option value="Философия">Философия</option>
        </select>
      </section>

      <div style={styles.grid}>
        {filteredWorks.map(work => (
          <div key={work.id} style={styles.card}>
            <span style={styles.year}>{work.year}</span>
            <h3 style={styles.cardTitle}>{work.title}</h3>
            <p style={styles.desc}>{work.description}</p>
            <div style={styles.tag}>{work.theme}</div>
          </div>
        ))}
      </div>
      
      {filteredWorks.length === 0 && <p style={{textAlign: 'center'}}>Ничего не найдено...</p>}
    </div>
  );
};

// Инлайновые стили (чтобы всё было в одном файле для примера)
const styles = {
  container: { padding: '40px', fontFamily: 'Arial, sans-serif', backgroundColor: '#f4f1ea', minHeight: '100vh' },
  header: { textAlign: 'center', marginBottom: '40px' },
  title: { fontSize: '2.5rem', color: '#2c3e50', borderBottom: '2px solid #c5a059', display: 'inline-block' },
  subtitle: { color: '#7f8c8d', marginTop: '10px' },
  controls: { display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '30px' },
  input: { padding: '10px', borderRadius: '5px', border: '1px solid #ccc', width: '250px' },
  select: { padding: '10px', borderRadius: '5px' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' },
  card: { background: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', transition: '0.3s' },
  cardTitle: { margin: '10px 0', color: '#2c3e50' },
  year: { fontSize: '0.8rem', color: '#c5a059', fontWeight: 'bold' },
  desc: { fontSize: '0.9rem', color: '#666' },
  tag: { display: 'inline-block', marginTop: '10px', padding: '3px 8px', backgroundColor: '#e8e4d9', borderRadius: '5px', fontSize: '0.7rem' }
};

export default AitmatovApp;