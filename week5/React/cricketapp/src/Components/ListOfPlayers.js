import React from "react";

function ListOfPlayers() {

    const players = [
        { name: "Virat", score: 95 },
        { name: "Rohit", score: 88 },
        { name: "Gill", score: 72 },
        { name: "Rahul", score: 65 },
        { name: "Pant", score: 90 },
        { name: "Hardik", score: 60 },
        { name: "Jadeja", score: 78 },
        { name: "Ashwin", score: 55 },
        { name: "Bumrah", score: 80 },
        { name: "Shami", score: 68 },
        { name: "Siraj", score: 74 }
    ];

    const below70 = players.filter(player => player.score < 70);

    return (

        <div>

            <h2>List of Players</h2>

            <table border="1" cellPadding="8">

                <thead>

                    <tr>
                        <th>Name</th>
                        <th>Score</th>
                    </tr>

                </thead>

                <tbody>

                    {
                        players.map((player, index) => (

                            <tr key={index}>
                                <td>{player.name}</td>
                                <td>{player.score}</td>
                            </tr>

                        ))
                    }

                </tbody>

            </table>

            <h2>Players with Score Below 70</h2>

            <ul>

                {
                    below70.map((player, index) => (

                        <li key={index}>
                            {player.name} - {player.score}
                        </li>

                    ))
                }

            </ul>

        </div>

    );

}

export default ListOfPlayers;