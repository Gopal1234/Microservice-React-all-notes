import {useParams} from "react-router-dom";

const flights = [
  { id: 1, source: "Chennai", destination: "Kolkata" },
  { id: 2, source: "Delhi", destination: "Mumbai" },
  { id: 3, source: "Chennai", destination: "Delhi" }
];
function FlightDisplay() {
  const { source, destination } = useParams();
  const results = flights.filter(
    f => f.source.toLowerCase() === source.toLowerCase() &&
         f.destination.toLowerCase() === destination.toLowerCase()
  );

  return (
    <div>
      <h2>Flights from {source} to {destination}</h2>
      {results.length > 0 ? (
        <ul>
          {results.map(f => (
            <li key={f.id}>Flight {f.id}: {f.source} → {f.destination}</li>
          ))}
        </ul>
      ) : (
        <p>No flights found.</p>
      )}
    </div>
  );
}
export default FlightDisplay;