import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

function UploadProperty() {
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    price: '',
    type: '',
    description: '',
    images: [],
    video: null,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Property Data:', formData);
    // TODO: send to backend API
  };

  return (
    <div className="page-wrapper bg-accentBeige">
      <Header />

      <main className="container py-12">
        <h1 className="section-heading mb-8">Upload Property</h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-2xl shadow-lg max-w-3xl mx-auto"
        >
          {/* Title */}
          <div className="mb-6">
            <label className="block mb-2 font-medium text-textDark">
              Property Title
            </label>
            <input
              type="text"
              placeholder="e.g. Modern Villa in Lagos"
              className="w-full p-3 border border-neutralGray rounded-lg focus:outline-none focus:ring-2 focus:ring-primaryGreen"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          {/* Location */}
          <div className="mb-6">
            <label className="block mb-2 font-medium text-textDark">
              Location
            </label>
            <input
              type="text"
              placeholder="e.g. Lekki Phase 1, Lagos"
              className="w-full p-3 border border-neutralGray rounded-lg focus:outline-none focus:ring-2 focus:ring-primaryGreen"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            />
          </div>

          {/* Price */}
          <div className="mb-6">
            <label className="block mb-2 font-medium text-textDark">
              Price
            </label>
            <input
              type="text"
              placeholder="₦150,000,000"
              className="w-full p-3 border border-neutralGray rounded-lg focus:outline-none focus:ring-2 focus:ring-primaryGreen"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            />
          </div>

          {/* Type */}
          <div className="mb-6">
            <label className="block mb-2 font-medium text-textDark">
              Property Type
            </label>
            <select
              className="w-full p-3 border border-neutralGray rounded-lg focus:outline-none focus:ring-2 focus:ring-primaryGreen"
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
            >
              <option value="">Select type...</option>
              <option value="apartment">Apartment</option>
              <option value="house">House</option>
              <option value="land">Land</option>
            </select>
          </div>

          {/* Description */}
          <div className="mb-6">
            <label className="block mb-2 font-medium text-textDark">
              Description
            </label>
            <textarea
              placeholder="Write a short description..."
              rows="5"
              className="w-full p-3 border border-neutralGray rounded-lg focus:outline-none focus:ring-2 focus:ring-primaryGreen"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          {/* Images */}
          <div className="mb-6">
            <label className="block mb-2 font-medium text-textDark">
              Upload Images
            </label>
            <input
              type="file"
              multiple
              accept="image/*"
              className="w-full border border-neutralGray rounded-lg p-3 bg-accentBeige cursor-pointer"
              onChange={(e) => setFormData({ ...formData, images: e.target.files })}
            />
          </div>

          {/* Video */}
          <div className="mb-6">
            <label className="block mb-2 font-medium text-textDark">
              Upload Video (Optional)
            </label>
            <input
              type="file"
              accept="video/*"
              className="w-full border border-neutralGray rounded-lg p-3 bg-accentBeige cursor-pointer"
              onChange={(e) => setFormData({ ...formData, video: e.target.files[0] })}
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-primaryGreen text-white py-3 rounded-lg font-semibold hover:bg-primaryGreenDark transition"
          >
            Upload Property
          </button>
        </form>
      </main>

      <Footer />
    </div>
  );
}

export default UploadProperty;
