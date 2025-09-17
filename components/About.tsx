
import React from 'react';

const teamMembers = [
  { name: 'Alex Johnson', role: 'Lead Chef & AI Whisperer', avatar: 'https://picsum.photos/seed/dev1/200' },
  { name: 'Maria Garcia', role: 'UI/UX Designer', avatar: 'https://picsum.photos/seed/dev2/200' },
  { name: 'Sam Lee', role: 'Backend Guru', avatar: 'https://picsum.photos/seed/dev3/200' },
];

const About: React.FC = () => {
  return (
    <div className="bg-white">
      <div className="container mx-auto px-6 py-16 sm:py-24">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800">About FlavorVerse</h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-600">
            Fusing culinary artistry with cutting-edge artificial intelligence to revolutionize your kitchen experience.
          </p>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Mission</h2>
            <p className="text-gray-600 mb-4 text-lg">
              At FlavorVerse, our mission is to inspire creativity and confidence in the kitchen for everyone, from novice cooks to seasoned chefs. We believe that delicious, home-cooked meals should be accessible to all, regardless of time constraints or ingredient availability.
            </p>
            <p className="text-gray-600 text-lg">
              We're leveraging the power of AI to break down the barriers of cooking, providing personalized recipe suggestions that are both exciting and practical. We're not just a recipe site; we're your personal culinary assistant, ready to help you discover your next favorite meal.
            </p>
          </div>
          <div className="order-1 md:order-2">
            <img src="https://picsum.photos/seed/about/600/400" alt="Team working on recipes" className="rounded-lg shadow-xl w-full h-auto" />
          </div>
        </div>

        <div className="mt-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Meet the Innovators</h2>
            <p className="text-gray-600 mt-2 max-w-2xl mx-auto">The talented individuals passionate about changing the way we cook.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <div key={member.name} className="text-center p-6 bg-gray-50 rounded-lg shadow-md">
                <img src={member.avatar} alt={member.name} className="w-32 h-32 rounded-full mx-auto mb-4 ring-4 ring-orange-200" />
                <h3 className="text-xl font-bold text-gray-800">{member.name}</h3>
                <p className="text-orange-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
