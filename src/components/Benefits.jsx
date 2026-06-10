import "../styles/Benefits.css";

function Benefits() {
  const benefits = [
    { title: "Fun freebies", description: "Earn free coffee, birthday treat, and tea refills." },
    { title: "Order & pay ahead", description: "Use the app for curbside or in-store pickup." },
    { title: "Get to free faster", description: "Preload your Starbucks card to earn stars quicker." },
  ];

  return (
    <div className="benefits-section">
      <h2>Benefits</h2>
      <div className="benefits-container">
        {benefits.map((b, index) => (
          <div key={index} className="benefit-card">
            <h3>{b.title}</h3>
            <p>{b.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Benefits;
