import React from "react";
import "../App.css"; // ✅ no need for "app ="
function Home() {
  return (
    <>
      <div>
        {/* inline css */}
        <h1 style={{ padding: "20px", color: "red" }}>Software Development</h1>

        <h2 style={{ padding: "20px", color: "blue" }}></h2>

        <h5
          style={{
            padding: "20px",
            color: "green",
          }}
        >
          vikas nagarwal
        </h5>

        <h6
          style={{
            padding: "20px",
            color: "purple",
          }}
        >
          software developmet company
        </h6>

        <hr />
        <div className="home">
          <h1>Welcome to Home Page</h1>
          <p>This is the home page of our React application.</p>
        </div>
      </div>
    </>
  );
}

export default Home;
