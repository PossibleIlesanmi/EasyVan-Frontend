import { useParams } from 'react-router-dom';
import ReactPlayer from 'react-player';
import Header from '../components/Header';
import Footer from '../components/Footer';

function PropertyDetails() {
  const { id } = useParams();
  // Mock data (replace with API call later)
  const property = {
    id,
    title: 'Modern Villa',
    location: 'Lagos, Nigeria',
    price: '₦150M',
    description: 'A luxurious 5-bedroom villa with modern amenities.',
    images: ['/assets/villa1.jpg', '/assets/villa2.jpg'],
    video: '/assets/villa-video.mp4',
  };

  return (
    <div className="min-h-screen bg-neutralGray">
      <Header />
      <main className="container mx-auto py-8">
        <h1 className="text-3xl font-bold text-primaryGreen">{property.title}</h1>
        <p className="text-gray-600">{property.location}</p>
        <p className="text-xl font-bold">{property.price}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          {property.images.map((img, index) => (
            <img key={index} src={img} alt={`Property ${index}`} className="w-full h-64 object-cover rounded" />
          ))}
        </div>
        {property.video && (
          <div className="mt-4">
            <ReactPlayer url={property.video} controls width="100%" height="400px" />
          </div>
        )}
        <p className="mt-4 text-gray-700">{property.description}</p>
      </main>
      <Footer />
    </div>
  );
}

export default PropertyDetails;