import { useState } from "react";

type Tab = "world" | "team" | "moondex" | "quests" | "profile";

const tabs: { id: Tab; label: string; icon: string }[] = [
  { id: "world", label: "Мир", icon: "🌙" },
  { id: "team", label: "Команда", icon: "🐾" },
  { id: "moondex", label: "MoonDex", icon: "📖" },
  { id: "quests", label: "Задания", icon: "✨" },
  { id: "profile", label: "Профиль", icon: "👤" },
];

const creatures = [
  { name: "Lunacat", element: "Лунный", rarity: "Редкий", emoji: "🐈‍⬛", level: 5 },
  { name: "Flameling", element: "Огонь", rarity: "Обычный", emoji: "🦊", level: 3 },
  { name: "Mossbun", element: "Природа", rarity: "Необычный", emoji: "🐰", level: 2 },
];

function App() {
  const [activeTab, setActiveTab] = useState<Tab>("world");
  const [sparks] = useState(1250);
  const [tokens] = useState(12);

  return (
    <main className="app">
      <header className="topbar">
        <div className="brand">
          <span className="brand-icon">🌙</span>
          <div>
            <h1>MOONPAWS</h1>
            <span className="subtitle">PETVERSE</span>
          </div>
        </div>

        <div className="wallet">
          <span>✨ {sparks.toLocaleString()}</span>
          <span>🔮 {tokens}</span>
        </div>
      </header>

      <section className="welcome">
        <p className="eyebrow">ДОБРО ПОЖАЛОВАТЬ В PETVERSE</p>
        <h2>Твой мир ждёт тебя!</h2>
        <p>Исследуй миры, собирай существ и открывай тайны Луны.</p>
      </section>

      <section className="content">
        {activeTab === "world" && (
          <div className="world-page">
            <h2>🌌 Миры MOONPAWS</h2>

            <article className="region-card">
              <div className="region-art">🌲🌙✨</div>
              <div className="region-info">
                <span className="status">● ДОСТУПЕН</span>
                <h3>Лунный лес</h3>
                <p>Таинственный лес, полный необычных существ.</p>
                <button className="primary-button">Исследовать</button>
              </div>
            </article>

            <article className="region-card locked">
              <div className="region-art">❄️🏔️</div>
              <div className="region-info">
                <span className="status">🔒 ЗАБЛОКИРОВАН</span>
                <h3>Кристальные горы</h3>
                <p>Откроются по мере развития твоего приключения.</p>
              </div>
            </article>
          </div>
        )}

        {activeTab === "team" && (
          <div>
            <h2>🐾 Твоя команда</h2>
            <p className="muted">Твои спутники в приключении.</p>

            <div className="creature-list">
              {creatures.map((creature) => (
                <article className="creature-card" key={creature.name}>
                  <div className="creature-emoji">{creature.emoji}</div>
                  <div>
                    <h3>{creature.name}</h3>
                    <p>{creature.element} · {creature.rarity}</p>
                    <span>Уровень {creature.level}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {activeTab === "moondex" && (
          <div>
            <h2>📖 MoonDex</h2>
            <p className="muted">Существа, которых можно встретить в Petverse.</p>
            <div className="stat-card">
              <strong>3 / 12</strong>
              <span>Открыто существ</span>
            </div>
            <div className="creature-list">
              {creatures.map((creature) => (
                <article className="creature-card" key={creature.name}>
                  <div className="creature-emoji">{creature.emoji}</div>
                  <div>
                    <h3>{creature.name}</h3>
                    <p>{creature.element} · {creature.rarity}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {activeTab === "quests" && (
          <div>
            <h2>✨ Задания</h2>
            <article className="quest-card">
              <span>🌱 ЕЖЕДНЕВНОЕ</span>
              <h3>Первое приключение</h3>
              <p>Исследуй Лунный лес и познакомься с его обитателями.</p>
              <strong>Награда: 100 ✨</strong>
            </article>
            <article className="quest-card">
              <span>🐾 ОБУЧЕНИЕ</span>
              <h3>Собери команду</h3>
              <p>Познакомься со своими первыми спутниками.</p>
              <strong>Награда: 50 ✨</strong>
            </article>
          </div>
        )}

        {activeTab === "profile" && (
          <div>
            <h2>👤 Профиль игрока</h2>
            <div className="profile-card">
              <div className="avatar">🌙</div>
              <h3>Путешественник</h3>
              <p>Уровень 1</p>
              <div className="progress">
                <div className="progress-fill" />
              </div>
              <span>0 / 100 XP</span>
            </div>
            <div className="stat-grid">
              <div className="stat-card">
                <strong>3</strong>
                <span>Существа</span>
              </div>
              <div className="stat-card">
                <strong>1</strong>
                <span>Регион</span>
              </div>
              <div className="stat-card">
                <strong>0</strong>
                <span>Победы</span>
              </div>
            </div>
          </div>
        )}
      </section>

      <nav className="bottom-nav">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={activeTab === tab.id ? "nav-item active" : "nav-item"}
            onClick={() => setActiveTab(tab.id)}
          >
            <span>{tab.icon}</span>
            <small>{tab.label}</small>
          </button>
        ))}
      </nav>
    </main>
  );
}

export default App;