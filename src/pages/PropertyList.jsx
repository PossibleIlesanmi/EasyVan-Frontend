import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import PropertyCard from '../components/PropertyCard';
import Footer from '../components/Footer';

function PropertyList() {
  const properties = [
    { id: 1, title: 'Modern Villa', location: 'Lagos, Nigeria', price: '₦150M', image: '/assets/House2.jpg' },
    { id: 2, title: 'City Apartment', location: 'Abuja, Nigeria', price: '₦80M', image: '/assets/Apartment2.jpg' },
    { id: 3, title: 'Land Plot', location: 'Port Harcourt, Nigeria', price: '₦30M', image: '/assets/Land2.jpg' },
  ];

  return (
    <div className="page-wrapper">
      <Header />
      <main className="container">
        <h1 className="section-heading">Properties for Sale</h1>
        <SearchBar />
        <section className="property-grid">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default PropertyList;