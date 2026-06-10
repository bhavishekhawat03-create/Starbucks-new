import "../styles/FeaturedDrinks.css";
import { useState } from "react";

const drinks = [
  { name: "Caramel Macchiato", desc: "Espresso with vanilla & caramel drizzle", cat: "hot", badge: "popular", icon: "☕", bg: "#fff8e1" },
  { name: "Cold Brew", desc: "Slow-steeped for 20 hours, bold & smooth", cat: "cold", badge: "popular", icon: "🧊", bg: "#e8f5e9" },
  { name: "Matcha Latte", desc: "Ceremonial matcha with steamed oat milk", cat: "hot", badge: "new", icon: "🍵", bg: "#f1f8e9" },
  { name: "Strawberry Refresher", desc: "Real strawberries with coconut milk", cat: "cold", badge: "seasonal", icon: "🍓", bg: "#fce4ec" },
  { name: "Caramel Frappuccino", desc: "Blended coffee, milk & caramel sauce", cat: "frappuccino", badge: "popular", icon: "🥤", bg: "#fff3e0" },
  { name: "Nitro Cold Brew", desc: "Silky nitrogen-infused cold brew coffee", cat: "cold", badge: "new", icon: "✨", bg: "#ede7f6" },
  { name: "Pumpkin Spice Latte", desc: "Espresso with pumpkin & warm spices", cat: "hot", badge: "seasonal", icon: "🎃", bg: "#fbe9e7" },
  { name: "Mocha Frappuccino", desc: "Rich chocolate blended with coffee", cat: "frappuccino", badge: "popular", icon: "🍫", bg: "#efebe9" },
];

const filters = ["all", "hot", "cold", "frappuccino"];

function FeaturedDrinks() {
  const [active, setActive] = useState("all");
  const filtered = active === "all" ? drinks : drinks.filter((d) => d.cat === active);

  return (
    <div className="fd-wrap">
      <div className="fd-header">
        <h2>Featured Drinks</h2>
        <p>Handcrafted beverages made just the way you like them — order ahead or enjoy in store</p>
      </div>

      <div className="fd-filters">
        {filters.map((f) => (
          <button
            key={f}
            className={active === f ? "active" : ""}
            onClick={() => setActive(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <div className="fd-grid">
        {filtered.map((drink, i) => (
          <div key={i} className="fd-card">
            <div className="fd-card-top" style={{ background: drink.bg }}>
              <span className="fd-icon">{drink.icon}</span>
              <span className={`fd-badge badge-${drink.badge}`}>
                {drink.badge.charAt(0).toUpperCase() + drink.badge.slice(1)}
              </span>
            </div>
            <div className="fd-card-body">
              <h3>{drink.name}</h3>
              <p>{drink.desc}</p>
              <div className="fd-card-footer">
                <span className="fd-tag">{drink.cat}</span>
                <div className="fd-arrow">→</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="fd-view-all">
        <button onClick={() => window.location.hash = "#menu"}>View full menu</button>
      </div>
    </div>
  );
}

export default FeaturedDrinks;