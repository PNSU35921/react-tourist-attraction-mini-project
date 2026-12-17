import TripCard from "./TripCard";

function TripList({ trips, onTagClick }) {
  return (
    <div className="trip-list">
      {trips.map((trip) => {
        return (
          <TripCard
            key={trip.eid}
            trip={trip}
            onTagClick={onTagClick}
          />
        );
      })}
    </div>
  );
}

export default TripList;