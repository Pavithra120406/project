import { useState } from "react";

import { BrowserRouter, Route, Routes } from "react-router-dom";

import "./App.css";

//import Dashboard from "./modules/Dashboard";

import Login from "./modules/Login";

import Register from "./modules/Register";

function App() {

  const [count, setCount] = useState(0); // [state,setState] = useState(initialValue)

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/register" element={<Register />} />

      </Routes>

    </BrowserRouter>

  );

}

export default App;