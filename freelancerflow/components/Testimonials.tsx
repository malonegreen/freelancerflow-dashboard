"use client";

import { useState, useEffect } from "react";

const testimonials = [
  {
    id: 1,
    name: "Alex Chen",
    role: "SaaS Founder",
    content: "Jayden built an automation system that saved our team 20+ hours per week. The implementation was flawless and the ongoing support has been exceptional.",
    rating: 5,
  },
  {
    id: 2,
    name: "Maria Rodriguez",
    role: "Marketing Agency Owner",
    content: "The workflow automation Jayden set up transformed how we handle client onboarding. What used to take days now happens automatically.",
    rating: 5,
  },
  {
    id: 3,
    name: "David Kim",
    role: "E-commerce Manager",
    content: "Professional, reliable, and incredibly skilled. Jayden's AI automation solutions have directly impacted our bottom line.",
    rating: 5,
  },
  {
    id: 4,
    name: "Sarah Johnson",
    role: "Startup CEO",
    content: "Working with Jayden was a game-changer. He understood our needs perfectly and delivered beyond expectations.",
    rating: 5,
  },
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Client <span className="gradient-text">Testimonials</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            What clients say about working with me on Fiverr and beyond.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Main testimonial */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl mb-8 card-hover">
            <div className="flex items-start mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mr-6">
                {testimonials[currentIndex].name.charAt(0)}
              </div>
              <div>
                <div className="flex items-center mb-2">
                  <h3 className="text-xl font-bold mr-4">{testimonials[currentIndex].name}</h3>
                  <div className="flex">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-400">{testimonials[currentIndex].role}</p>
              </div>
            </div>
            
            <p className="text-gray-700 dark:text-gray-300 text-lg italic">
              "{testimonials[currentIndex].content}"
            </p>
          </div>

          {/* Testimonial indicators */}
          <div className="flex justify-center space-x-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentIndex === index
                    ? "bg-gradient-to-r from-blue-600 to-purple-600"
                    : "bg-gray-300 dark:bg-gray-700"
                }`}
                aria-label={`View testimonial ${index + 1}`}
              />
            ))}
          </div>

          {/* Fiverr badge */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-full font-semibold">
              <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.004 5.424a2.275 2.275 0 00-1.724-.775H2.72a2.275 2.275 0 00-1.724.775 2.275 2.275 0 00-.775 1.724v9.704a2.275 2.275 0 00.775 1.724 2.275 2.275 0 001.724.775h18.56a2.275 2.275 0 001.724-.775 2.275 2.275 0 00.775-1.724V7.148a2.275 2.275 0 00-.775-1.724zM9.22 15.8l-3.744-4.8 3.744-4.8h2.056l-3.744 4.8 3.744 4.8zm5.72 0V8.2h2.056v7.6zm4.064-6.4l-2.056 2.4 2.056 2.4h2.056l-2.056-2.4 2.056-2.4z" />
              </svg>
              Top-Rated Seller on Fiverr
            </div>
            <p className="text-gray-600 dark:text-gray-400 mt-4">
              <a
                href="https://www.fiverr.com/jayden_automation"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 dark:text-blue-400 hover:underline"
              >
                View my Fiverr profile
              </a>{" "}
              for more reviews and ratings
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;