import TripCard from "./TripCard";

function TripList({ trips }) {
  return (
    <div className="trip-list">
      {trips.map((trip) => {
        return <TripCard key={trip.eid} trip={trip} />;
      })}
    </div>
  );
}

export default TripList;