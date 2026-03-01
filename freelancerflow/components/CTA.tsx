const CTA = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-3xl p-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to <span className="gradient-text">Automate</span> Your Business?
            </h2>
            
            <p className="text-gray-600 dark:text-gray-400 text-xl mb-10 max-w-2xl mx-auto">
              Let's build systems that save you time, reduce errors, and drive growth.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                <div className="text-2xl mb-4">🚀</div>
                <h3 className="font-bold text-lg mb-2">Fast Delivery</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Most projects delivered in 12-24 hours
                </p>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                <div className="text-2xl mb-4">💬</div>
                <h3 className="font-bold text-lg mb-2">Clear Communication</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Regular updates and responsive support
                </p>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                <div className="text-2xl mb-4">✅</div>
                <h3 className="font-bold text-lg mb-2">Quality Guarantee</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Professional work with ongoing support
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://www.fiverr.com/jayden_automation"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-10 py-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-bold text-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                Hire on Fiverr
                <svg className="w-6 h-6 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-10 py-5 border-2 border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-bold text-lg hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300"
              >
                Contact Directly
              </a>
            </div>

            <p className="text-gray-500 dark:text-gray-500 text-sm mt-8">
              Response time: Usually within 1 hour • Available for new projects
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;