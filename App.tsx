
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Programs from './components/Programs';
import Teachers from './components/Teachers';
import ParentAIHub from './components/ParentAIHub';
import Location from './components/Location';
import Testimonials from './components/Testimonials';
import FollowUs from './components/FollowUs';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';

function App() {
  return (
    <div className="min-h-screen bg-blue-50/30">
      <Navbar />
      <main>
        <Hero />
        
        {/* Features Highlights */}
        <section className="py-12 bg-white border-y">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Healthy Meals", icon: "🍎" },
              { label: "CCTV Access", icon: "📹" },
              { label: "Outdoor Play", icon: "🌳" },
              { label: "Early Learning", icon: "📚" }
            ].map((f, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <span className="text-3xl">{f.icon}</span>
                <span className="font-bold text-gray-700 text-sm">{f.label}</span>
              </div>
            ))}
          </div>
        </section>

        <Programs />
        <Teachers />
        <ParentAIHub />
        
        {/* Gallery Preview */}
        <section id="gallery" className="py-24 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-4xl font-bold mb-4">Capturing Happy Moments</h2>
                <p className="text-gray-600">A glimpse into daily life at Balakai.</p>
              </div>
              <button className="text-blue-600 font-bold hover:underline">View All →</button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <img src="https://picsum.photos/seed/kids1/600/400" className="rounded-3xl hover:scale-105 transition duration-300 shadow-md" alt="Play" />
              <img src="https://picsum.photos/seed/kids2/600/400" className="rounded-3xl hover:scale-105 transition duration-300 shadow-md mt-8" alt="Learn" />
              <img src="https://picsum.photos/seed/kids3/600/400" className="rounded-3xl hover:scale-105 transition duration-300 shadow-md" alt="Eat" />
              <img src="https://picsum.photos/seed/kids4/600/400" className="rounded-3xl hover:scale-105 transition duration-300 shadow-md mt-8" alt="Nap" />
            </div>
          </div>
        </section>

        <Location />
        <Testimonials />
        <FollowUs />
        
        {/* Final CTA */}
        <section className="py-24 bg-blue-600 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
             <div className="grid grid-cols-10 h-full">
               {[...Array(100)].map((_, i) => (
                 <div key={i} className="border border-white/20"></div>
               ))}
             </div>
          </div>
          <div className="max-w-3xl mx-auto px-4 text-center text-white relative z-10">
            <h2 className="text-4xl font-bold mb-8">Give Your Child the Best Start Possible</h2>
            <p className="text-blue-100 text-lg mb-10">
              Limited spots available for the upcoming semester. Secure your placement today!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-10 py-4 rounded-2xl font-bold text-lg hover:bg-blue-50 transition">
                Apply for Enrollment
              </button>
              <button className="bg-blue-500 text-white border-2 border-blue-400 px-10 py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition">
                Call Admissions
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
}

export default App;
