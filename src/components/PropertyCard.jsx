import { Link } from 'react-router-dom';

function PropertyCard({ property }) {
  return (
    <Link to={`/properties/${property.id}`} className="property-card">
      <img src={property.image} alt={property.title} />
      <div className="content">
        <h3>{property.title}</h3>
        <p>{property.location}</p>
        <p style={{ fontWeight: 'bold', color: '#2E7D32' }}>{property.price}</p>
      </div>
    </Link>
  );
}

export default PropertyCard;