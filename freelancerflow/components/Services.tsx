const services = [
  {
    title: "AI Automation Development",
    description: "Custom AI systems and automation workflows that solve specific business problems.",
    icon: "🤖",
    features: ["Custom AI assistants", "Workflow automation", "Process optimization", "Integration setup"],
    price: "$200-500",
  },
  {
    title: "Business Process Optimization",
    description: "Analyze and automate business processes to save time and reduce errors.",
    icon: "⚡",
    features: ["Process analysis", "Automation design", "Implementation", "Training & support"],
    price: "$300-800",
  },
  {
    title: "Custom Development",
    description: "Tailored software solutions built with modern technologies and best practices.",
    icon: "💻",
    features: ["Web applications", "API development", "Database design", "Deployment & maintenance"],
    price: "$400-1500",
  },
];

const Services = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            My <span className="gradient-text">Services</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Professional automation and development services tailored to your business needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg card-hover border border-gray-200 dark:border-gray-700"
            >
              <div className="text-4xl mb-6">{service.icon}</div>
              
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">{service.description}</p>
              
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Includes:</h4>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-600 dark:text-gray-400">
                      <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-2xl font-bold gradient-text">{service.price}</span>
                    <span className="text-gray-600 dark:text-gray-400 text-sm ml-2">starting at</span>
                  </div>
                  <a
                    href="https://www.fiverr.com/jayden_automation"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-300"
                  >
                    Order Now
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Need something custom? I offer tailored solutions for unique business requirements.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center px-8 py-4 border-2 border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-semibold text-lg hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300"
          >
            Get Custom Quote
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;