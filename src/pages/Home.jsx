import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import PropertyCard from '../components/PropertyCard';
import Footer from '../components/Footer';

function Home() {
  const featuredProperties = [
    { id: 1, title: 'Modern Villa', location: 'Lagos, Nigeria', price: '₦150M', image: '/assets/House1.jpg' },
    { id: 2, title: 'City Apartment', location: 'Abuja, Nigeria', price: '₦80M', image: '/assets/Apartment1.jpg' },
    { id: 3, title: 'Land Plot', location: 'Port Harcourt, Nigeria', price: '₦30M', image: '/assets/Land1.jpg' },
  ];

  return (
    <div className="page-wrapper">
      <Header />
      <main className="container">
        <h1 className="section-heading">Welcome to Easyvan International</h1>
        <SearchBar />
        <section className="property-grid">
          <h2 className="subheading">Featured Properties</h2>
          {featuredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default Home;