import CopyLinkButton from "./CopyLinkButton";

function TripCard({ trip, onTagClick }) {
  return (
    <article className="trip-card">
      <img
        className="trip-main-photo"
        src={trip.photos[0]}
        alt={trip.title}
      />

      <div className="trip-content">
        <h2 className="trip-title">
          <a
            href={trip.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {trip.title}
          </a>
        </h2>

        <p className="trip-description">
          {trip.description.length > 100
            ? trip.description.slice(0, 97) + "..."
            : trip.description}
        </p>

        <a
          className="read-more"
          href={trip.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          อ่านต่อ
        </a>

        <div className="trip-tags">
          หมวด{" "}
          {trip.tags.map((tag, index) => {
            return (
              <span key={tag}>
                {index === trip.tags.length - 1 && index > 0
                  ? " และ "
                  : " "}
                <button
                  type="button"
                  className="trip-tag"
                  onClick={() => {
                    onTagClick(tag);
                  }}
                >
                  {tag}
                </button>
              </span>
            );
          })}
        </div>

        <div className="trip-bottom">
          <div className="trip-photos">
            {trip.photos.slice(1, 4).map((photo) => {
              return (
                <img
                  key={photo}
                  src={photo}
                  alt={trip.title}
                />
              );
            })}
          </div>

          <CopyLinkButton url={trip.url} />
        </div>
      </div>
    </article>
  );
}

export default TripCard;