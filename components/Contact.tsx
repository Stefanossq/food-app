
import React from 'react';
import Icon from './common/Icon';

const Contact: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd handle form submission here.
    alert('Thank you for your message! We will get back to you soon.');
  };

  return (
    <div className="bg-white">
      <div className="container mx-auto px-6 py-16 sm:py-24">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800">Contact Us</h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-600">
            Have a question, suggestion, or just want to say hi? We'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2 bg-gray-50 p-8 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                  <input type="text" id="name" name="name" required className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                  <input type="email" id="email" name="email" required className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500" />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700">Subject</label>
                <input type="text" id="subject" name="subject" required className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                <textarea id="message" name="message" rows={5} required className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500"></textarea>
              </div>
              <div>
                <button type="submit" className="w-full bg-orange-500 text-white font-semibold py-3 px-4 rounded-lg hover:bg-orange-600 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500">
                  Send Message
                </button>
              </div>
            </form>
          </div>

          {/* Contact Info */}
          <div className="bg-orange-500 text-white p-8 rounded-lg shadow-lg flex flex-col justify-center space-y-6">
             <div>
                <h3 className="text-xl font-bold">Address</h3>
                <p className="mt-1 opacity-90">123 Culinary Lane,<br/>Foodie Town, FL 45678</p>
             </div>
             <div>
                <h3 className="text-xl font-bold">Email</h3>
                <p className="mt-1 opacity-90">hello@flavorverse.com</p>
             </div>
             <div>
                <h3 className="text-xl font-bold">Phone</h3>
                <p className="mt-1 opacity-90">(555) 123-4567</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
