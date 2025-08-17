import Header from '../components/Header';
import Footer from '../components/Footer';
import { useState } from 'react';

function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login submitted:', formData);
  };

  return (
    <div className="page-wrapper">
      <Header />
      <main className="container">
        <h1 className="section-heading">Login</h1>
        {/* this is where the error is remove the clasname */}
        {/* or check the syle that is where the isssue is */}
        <form className="search-form" onSubmit={handleSubmit}>
          <label htmlFor="email" className='label-email'>Email</label>
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
          <br/>
          <label htmlFor="password">password</label>
          <input
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          />
          <button type="submit">Login</button>
        </form>
      </main>
      <Footer />
    </div>
  );
}

export default Login;