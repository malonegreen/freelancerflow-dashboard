const projects = [
  {
    id: 1,
    title: "FreelancerFlow Dashboard",
    description: "Comprehensive automation dashboard for freelancers managing clients, projects, invoices, and time tracking.",
    category: "Full-Stack Development",
    tech: ["Next.js", "TypeScript", "Tailwind", "Chart.js"],
    features: ["Client Management", "Project Tracking", "Invoice Automation", "Analytics"],
    status: "Live",
    link: "https://github.com/malonegreen/freelancerflow-dashboard",
    demo: "#",
  },
  {
    id: 2,
    title: "AI Content Automation System",
    description: "AI-powered system for automating content creation, scheduling, and distribution across platforms.",
    category: "AI Automation",
    tech: ["Python", "OpenAI API", "FastAPI", "PostgreSQL"],
    features: ["Content Generation", "Multi-platform", "Analytics", "Scheduling"],
    status: "In Development",
    link: "#",
    demo: "#",
  },
  {
    id: 3,
    title: "Business Process Automation Suite",
    description: "Suite of automation tools for common business processes using no-code/low-code platforms.",
    category: "Process Automation",
    tech: ["Zapier", "Make", "Notion API", "Airtable"],
    features: ["Workflow Templates", "API Integration", "Documentation", "Training"],
    status: "Live",
    link: "#",
    demo: "#",
  },
  {
    id: 4,
    title: "Discord Community Manager",
    description: "Advanced Discord bot for community management with AI moderation and engagement features.",
    category: "Bot Development",
    tech: ["Discord.js", "Node.js", "MongoDB", "AI APIs"],
    features: ["AI Moderation", "Automated Content", "Analytics", "Custom Commands"],
    status: "Live",
    link: "#",
    demo: "#",
  },
  {
    id: 5,
    title: "E-commerce Automation Platform",
    description: "Platform for automating e-commerce operations including inventory, orders, and customer service.",
    category: "E-commerce",
    tech: ["Next.js", "Stripe", "Shopify API", "Webhooks"],
    features: ["Order Processing", "Inventory Sync", "Customer Support", "Analytics"],
    status: "In Development",
    link: "#",
    demo: "#",
  },
  {
    id: 6,
    title: "Personal AI Assistant Setup",
    description: "Custom OpenClaw AI assistant configuration with specialized skills and automation workflows.",
    category: "AI Configuration",
    tech: ["OpenClaw", "Python", "Custom Skills", "Automation"],
    features: ["Voice Control", "Task Automation", "Skill Development", "Integration"],
    status: "Live",
    link: "#",
    demo: "#",
  },
];

const PortfolioProjects = () => {
  return (
    <div>
      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-12 justify-center">
        <button className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium">
          All Projects
        </button>
        <button className="px-6 py-3 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-700">
          AI Automation
        </button>
        <button className="px-6 py-3 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-700">
          Web Development
        </button>
        <button className="px-6 py-3 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-700">
          Process Automation
        </button>
      </div>

      {/* Projects grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg card-hover border border-gray-200 dark:border-gray-700"
          >
            {/* Project header */}
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-semibold rounded-full">
                    {project.category}
                  </span>
                  <span className={`ml-2 px-3 py-1 text-xs font-semibold rounded-full ${
                    project.status === "Live"
                      ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300"
                      : "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300"
                  }`}>
                    {project.status}
                  </span>
                </div>
              </div>

              <h3 className="text-xl font-bold mb-3">{project.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">{project.description}</p>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Features */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Key Features</h4>
                <ul className="space-y-2">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex items-center text-gray-600 dark:text-gray-400">
                      <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Project footer */}
            <div className="px-6 py-4 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-200 dark:border-gray-700">
              <div className="flex justify-between items-center">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
                >
                  View Code
                </a>
                <a
                  href={project.demo}
                  className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all duration-300"
                >
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="text-center mt-16">
        <div className="inline-flex items-center bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl p-8">
          <div className="text-left">
            <h3 className="text-2xl font-bold mb-3">Want Something Similar?</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md">
              I can build custom automation solutions tailored to your specific business needs.
            </p>
            <a
              href="https://www.fiverr.com/jayden_automation"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-xl transition-all duration-300"
            >
              Start a Project
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioProjects;