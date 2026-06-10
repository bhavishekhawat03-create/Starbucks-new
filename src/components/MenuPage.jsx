import React from "react";
import MenuSection from "../components/MenuSection";
import "../styles/Menu.css";

const MenuPage = () => {
  const menuData = [
    {
      title: "Hot Coffees",
      items: [
        "Caffè Americano",
        "Caffè Latte",
        "Cappuccino",
        "Flat White",
        "Espresso Roast",
      ],
    },
    {
      title: "Cold Coffees & Iced Drinks",
      items: [
        "Iced Coffee",
        "Cold Brew",
        "Nitro Cold Brew",
        "Iced Latte",
      ],
    },
    {
      title: "Frappuccinos®",
      items: [
        "Caramel Frappuccino®",
        "Mocha Frappuccino®",
        "Vanilla Bean Crème Frappuccino®",
      ],
    },
    {
      title: "Teas & Refreshers",
      items: [
        "Chai Tea Latte",
        "Green Tea",
        "Iced Tea Lemonade",
        "Strawberry Refresher",
      ],
    },
    {
      title: "Breakfast & Food",
      items: [
        "Bacon & Gouda Breakfast Sandwich",
        "Oatmeal",
        "Turkey & Swiss Sandwich",
        "Ham & Cheese Foldover",
      ],
    },
    {
      title: "Bakery & Snacks",
      items: [
        "Butter Croissant",
        "Blueberry Muffin",
        "Chocolate Chip Cookie",
        "Banana Bread",
      ],
    },
    {
      title: "Snacks & Desserts",
      items: [
        "Double Chocolate Brownie",
        "Cake Pop",
        "Cheese & Fruit Bistro Box",
      ],
    },
  ];

  return (
    <div className="menu-page">
      <h1 className="menu-main-title">Starbucks Menu</h1>
      {menuData.map((category) => (
        <MenuSection
          key={category.title}
          title={category.title}
          items={category.items}
        />
      ))}
    </div>
  );
};

export default MenuPage;
