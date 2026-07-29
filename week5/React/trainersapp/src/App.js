import React from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate
} from "react-router-dom";

import Home from "./components/Home";
import TrainersList from "./components/TrainersList";
import TrainerDetails from "./components/TrainersDetails";

function App() {

  return (

    <BrowserRouter>

      <nav>

        <Link to="/">Home</Link>

        {" | "}

        <Link to="/trainers">Trainers</Link>

      </nav>

      <hr />

      <Routes>

        <Route
          path="/"
          element={<Navigate to="/home" />}
        />

        <Route
          path="/home"
          element={<Home />}
        />

        <Route
          path="/trainers"
          element={<TrainersList />}
        />

        <Route
          path="/trainer/:id"
          element={<TrainerDetails />}
        />

      </Routes>

    </BrowserRouter>

  );

}

export default App;