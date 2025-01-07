import car from '../components/car.png';

function Review() {
  return (
    <div>
      <img
        src={
          "https://images.pexels.com/photos/112460/pexels-photo-112460.jpeg?cs=srgb&dl=pexels-mikebirdy-112460.jpg&fm=jpg"
        }
        style={{ width: "1550px", height: "600px", objectFit: "cover" }}
        alt="Luxury Cars"
      />
      <div
        style={{
          textAlign: "center",
          margin: "20px 0",
          color: "#333",
          fontFamily: "'Arial', sans-serif",
        }}
      >
        <h1 style={{ fontSize: "36px", fontWeight: "bold" }}>
          About Car Vault
        </h1>
      </div>
      <div style={{ padding: "20px", lineHeight: "1.6", fontSize: "18px" }}>
        <p>
          Welcome to <strong>Car Vault</strong>, where sophistication meets convenience. 
          Our premium car rental service offers an unparalleled selection of luxury vehicles 
          for those who seek elegance and performance in their travels.
        </p>

        <p>
          At Car Vault, we redefine the car rental experience by providing a fleet of meticulously 
          maintained high-end vehicles. From sleek sports cars to spacious luxury SUVs, we have 
          the perfect option for every occasion. Whether you're planning a business trip, a weekend 
          getaway, or a special event, Car Vault ensures you arrive in style.
        </p>

        <p>
          Our user-friendly app makes it effortless to browse our inventory, select your dream car, 
          and reserve it within minutes. To guarantee your peace of mind, we uphold the highest 
          standards of vehicle maintenance and cleanliness and provide comprehensive insurance coverage 
          with every rental.
        </p>

        <p>
          At Car Vault, customer satisfaction is our priority. Our dedicated team is available 
          around the clock to assist you with any questions or requests. We believe in delivering 
          a personalized experience, ensuring every journey you take with us is unforgettable.
        </p>

        <p>
          Thank you for choosing Car Vault. Let us elevate your driving experience and make your 
          next adventure truly exceptional.
        </p>
      </div>
    </div>
  );
}

export default Review;
