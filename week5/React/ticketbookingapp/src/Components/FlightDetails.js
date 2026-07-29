import React from "react";

function FlightDetails() {

    const flights = [
        {
            id: 101,
            from: "Chennai",
            to: "Bangalore",
            fare: 4500
        },
        {
            id: 102,
            from: "Delhi",
            to: "Mumbai",
            fare: 6500
        },
        {
            id: 103,
            from: "Hyderabad",
            to: "Pune",
            fare: 3800
        }
    ];

    return (

        <div>

            <h2>Flight Details</h2>

            <table border="1" cellPadding="10">

                <thead>

                    <tr>
                        <th>Flight No</th>
                        <th>From</th>
                        <th>To</th>
                        <th>Fare</th>
                    </tr>

                </thead>

                <tbody>

                    {

                        flights.map((flight) => (

                            <tr key={flight.id}>
                                <td>{flight.id}</td>
                                <td>{flight.from}</td>
                                <td>{flight.to}</td>
                                <td>₹ {flight.fare}</td>
                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}

export default FlightDetails;