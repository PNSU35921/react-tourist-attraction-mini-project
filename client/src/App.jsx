import { useState, useEffect } from "react";
import "./App.css";
import SearchBar from "./components/SearchBar";
import TripList from "./components/TripList";
import getTrips from "./services/tripApi";

function App() {
  const [trips, setTrips] = useState([]);

  async function fetchTrips() {
    try {
      const data = await getTrips();
      setTrips(data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchTrips();
  }, []);

  return (
    <div className="App">
      <h1 className="page-title">เที่ยวไหนดี</h1>
      <SearchBar />
      <TripList trips={trips} />
    </div>
  );
}

export default App;