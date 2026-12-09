
const tabs = [
  "At a Glance",
  "Year in Review",
  "Investment Case",
];

export default function NavigationTabs() {
  return (
    <nav className="navigation-tabs">
      {tabs.map((tab, index) => (
        <button
          key={tab}
          type="button"
          className={`navigation-tabs__button ${
            index === 0 ? "active" : ""
          }`}
        >
          {tab}
        </button>
      ))}
    </nav>
  );
}
