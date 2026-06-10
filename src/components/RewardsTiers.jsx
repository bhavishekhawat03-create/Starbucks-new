import "../styles/RewardsTiers.css";

function RewardsTiers() {
  const tiers = [
    { stars: 25, description: "Customize your drink" },
    { stars: 50, description: "Brewed hot coffee, bakery item or hot tea" },
    { stars: 150, description: "Handcrafted drink, hot breakfast or parfait" },
    { stars: 200, description: "Lunch sandwich, protein box or salad" },
    { stars: 400, description: "Select merchandise or at-home coffee" },
  ];

  return (
    <div className="rewards-tiers">
      <h2>Rewards Tiers</h2>
      <div className="tiers-container">
        {tiers.map((tier, index) => (
          <div key={index} className="tier-card">
            <h3>{tier.stars} ⭐</h3>
            <p>{tier.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RewardsTiers;
