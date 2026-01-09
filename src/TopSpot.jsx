const TopSpot = ({ name, description, location }) => (
    <div data-testid='topspot'>
        <h4>{name}</h4>
        <p>{description}</p>
        <a class='btn' data-testid='btn' href={`https://maps.google.com/?q=${location[0]},${location[1]}`} target="_blank">
            View on Google Maps
        </a>
    </div>
);

export default TopSpot;