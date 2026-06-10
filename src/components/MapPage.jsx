function MapPage() {
  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>Our Stores</h2>
      {/* ✅ Option 1: Static map image */}
      <img
        src="/assets/map-placeholder.png" // replace with your map image
        alt="Map of stores"
        style={{ width: "100%", maxWidth: "800px", borderRadius: "10px" }}
      />

      {/* OR Option 2: Google Maps iframe */}
      {/*
      <iframe
        title="Our Stores Map"
        src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE_HERE"
        width="100%"
        height="500"
        style={{ border: 0, borderRadius: "10px" }}
        allowFullScreen=""
        loading="lazy"
      ></iframe>
      */}
    </div>
  );
}

export default MapPage;
