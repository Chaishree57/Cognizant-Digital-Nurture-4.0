import React from "react";
import officeImage from "./office.jpg";

function App() {

  const office = {
    name: "Tech Park Office",
    rent: 55000,
    address: "MG Road, Bangalore"
  };

  const officeList = [
    {
      name: "Tech Park Office",
      rent: 55000,
      address: "MG Road, Bangalore"
    },
    {
      name: "Business Hub",
      rent: 75000,
      address: "Electronic City, Bangalore"
    },
    {
      name: "Corporate Tower",
      rent: 65000,
      address: "Whitefield, Bangalore"
    }
  ];

  return (

    <div style={{ textAlign: "center" }}>

      <h1>Office Space Rental App</h1>

      <img
        src={officeImage}
        alt="Office"
        width="500"
        height="300"
      />

      <hr />

      <h2>Office Details</h2>

      <p><b>Name:</b> {office.name}</p>

      <p
        style={{
          color: office.rent < 60000 ? "red" : "green"
        }}
      >
        <b>Rent:</b> ₹ {office.rent}
      </p>

      <p><b>Address:</b> {office.address}</p>

      <hr />

      <h2>Available Office Spaces</h2>

      {

        officeList.map((item, index) => (

          <div
            key={index}
            style={{
              border: "1px solid gray",
              margin: "15px",
              padding: "15px"
            }}
          >

            <h3>{item.name}</h3>

            <p
              style={{
                color: item.rent < 60000 ? "red" : "green"
              }}
            >
              Rent : ₹ {item.rent}
            </p>

            <p>Address : {item.address}</p>

          </div>

        ))

      }

    </div>

  );

}

export default App;