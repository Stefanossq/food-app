
import React from 'react';
import Icon from './common/Icon';

const testimonials = [
  {
    name: 'Sarah L.',
    title: 'Home Cook',
    quote: 'FlavorVerse has transformed my weeknight dinners! The AI suggestions are so creative and use ingredients I already have. It\'s a game-changer.',
    avatar: 'https://picsum.photos/seed/avatar1/100/100',
  },
  {
    name: 'Michael B.',
    title: 'Food Blogger',
    quote: 'The variety of recipes is incredible. I love the clean design and how easy it is to find inspiration. My readers love the recipes I share from here!',
    avatar: 'https://picsum.photos/seed/avatar2/100/100',
  },
  {
    name: 'Jessica T.',
    title: 'Busy Parent',
    quote: 'I used to be in a food rut. Now, I just type in one or two ingredients and get a list of amazing, family-friendly recipes. Less stress, more delicious meals.',
    avatar: 'https://picsum.photos/seed/avatar3/100/100',
  },
];

const TestimonialCard: React.FC<{ testimonial: typeof testimonials[0] }> = ({ testimonial }) => (
  <div className="bg-white p-8 rounded-xl shadow-lg flex flex-col items-center text-center">
    <img src={testimonial.avatar} alt={testimonial.name} className="w-20 h-20 rounded-full mb-4 ring-4 ring-orange-200" />
    <div className="flex items-center text-yellow-400 mb-4">
      {[...Array(5)].map((_, i) => <Icon key={i} name="star" className="w-5 h-5"/>)}
    </div>
    <p className="text-gray-600 italic mb-4">"{testimonial.quote}"</p>
    <div className="mt-auto">
      <p className="font-bold text-gray-800">{testimonial.name}</p>
      <p className="text-sm text-gray-500">{testimonial.title}</p>
    </div>
  </div>
);

const Testimonials: React.FC = () => {
  return (
    <section className="bg-gray-50 py-16 sm:py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">What Our Users Say</h2>
          <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
            We're helping thousands of food lovers cook smarter, not harder.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
