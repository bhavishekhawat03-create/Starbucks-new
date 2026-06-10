import "../styles/CTA.css";

function CTA({ onJoinClick }) {
  return (
    <div className="cta-section">
      <h2>Ready to start earning Stars?</h2>
      <p>Join Starbucks Rewards today and enjoy the perks.</p>
      <button className="btn-cta"  onClick={onJoinClick}>Join now</button>
      <button className="btn-cta-outline">
        <a 
      href="https://apps.apple.com/app/starbucks/id331177714" 
      target="_blank" 
      rel="noopener noreferrer"
      style={{ color: "white", cursor: "pointer", textDecoration: "none" }}
    >
      Download the App
    </a></button>
    
    </div>
  );
}

export default CTA;
