import React from "react";

const MenuSection = ({ title, items }) => {
  return (
    <section className="menu-section">
      <h2>{title}</h2>
      <ul className="menu-items-list">
        {items.map((item) => (
          <li key={item} className="menu-item">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default MenuSection;
