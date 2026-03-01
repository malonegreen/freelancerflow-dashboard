"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    id: 1,
    title: "FreelancerFlow Dashboard",
    description: "Automation dashboard for freelancers that manages clients, projects, invoices, and time tracking in one place.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Automation"],
    features: [
      "Client management automation",
      "Project timeline tracking",
      "Invoice generation",
      "Time tracking integration",
      "Analytics dashboard"
    ],
    impact: "Saves 10+ hours monthly on admin work",
    demoLink: "#",
    githubLink: "https://github.com/malonegreen/freelancerflow-dashboard",
    isFeatured: true,
  },
  {
    id: 2,
    title: "Discord Community Manager",
    description: "AI-powered Discord bot for community moderation, engagement, and content automation.",
    tags: ["Discord.js", "AI", "Automation", "Analytics"],
    features: [
      "AI-powered moderation",
      "Automated content scheduling",
      "Member engagement analytics",
      "Custom command system"
    ],
    impact: "Reduces moderation time by 70%",
    demoLink: "#",
    githubLink: "#",
    isFeatured: false,
  },
  {
    id: 3,
    title: "Business Automation Templates",
    description: "Template system for common business automations using Zapier, Make, and Notion.",
    tags: ["Zapier", "Make", "Notion", "Templates"],
    features: [
      "Drag-and-drop workflow builder",
      "Pre-built automation templates",
      "Documentation generator",
      "Integration testing"
    ],
    impact: "Enables non-technical users to build automations",
    demoLink: "#",
    githubLink: "#",
    isFeatured: false,
  },
];

const FeaturedProjects = () => {
  const [activeProject, setActiveProject] = useState(0);

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Real-world automation solutions that demonstrate technical expertise and business impact.
          </p>
        </div>

        {/* Project tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {projects.map((project, index) => (
            <button
              key={project.id}
              onClick={() => setActiveProject(index)}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                activeProject === index
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                  : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
              }`}
            >
              {project.title}
            </button>
          ))}
        </div>

        {/* Active project display */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden card-hover">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Left side - Project details */}
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  {projects[activeProject].isFeatured && (
                    <span className="px-3 py-1 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-semibold rounded-full">
                      Featured
                    </span>
                  )}
                  <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-semibold rounded-full">
                    Portfolio Project
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold mb-2">{projects[activeProject].title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  {projects[activeProject].description}
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {projects[activeProject].tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Features */}
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Key Features</h4>
                <ul className="space-y-2">
                  {projects[activeProject].features.map((feature, index) => (
                    <li key={index} className="flex items-center text-gray-600 dark:text-gray-400">
                      <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Impact */}
              <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center mr-3">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">Impact</p>
                    <p className="text-gray-600 dark:text-gray-400">{projects[activeProject].impact}</p>
                  </div>
                </div>
              </div>

              {/* CTA buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <a
                  href={projects[activeProject].demoLink}
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-300"
                >
                  Live Demo
                </a>
                <a
                  href={projects[activeProject].githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 border-2 border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300"
                >
                  View Code
                </a>
                <Link
                  href="/portfolio"
                  className="px-6 py-3 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium"
                >
                  View All Projects →
                </Link>
              </div>
            </div>

            {/* Right side - Project visualization */}
            <div className="relative">
              {/* Mock browser window */}
              <div className="bg-gray-900 rounded-lg overflow-hidden shadow-2xl">
                {/* Browser header */}
                <div className="bg-gray-800 px-4 py-3 flex items-center">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <div className="flex-1 text-center">
                    <div className="text-gray-400 text-sm font-mono">
                      freelancerflow-dashboard.vercel.app
                    </div>
                  </div>
                </div>
                
                {/* Browser content - Dashboard mockup */}
                <div className="p-6 bg-gray-900">
                  {/* Dashboard header */}
                  <div className="flex justify-between items-center mb-8">
                    <div>
                      <div className="h-4 w-32 bg-gray-700 rounded mb-2"></div>
                      <div className="h-3 w-24 bg-gray-800 rounded"></div>
                    </div>
                    <div className="h-10 w-32 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg"></div>
                  </div>
                  
                  {/* Stats cards */}
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="bg-gray-800 rounded-lg p-4">
                        <div className="h-3 w-16 bg-gray-700 rounded mb-3"></div>
                        <div className="h-6 w-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded"></div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Chart area */}
                  <div className="bg-gray-800 rounded-lg p-4 mb-8">
                    <div className="h-4 w-24 bg-gray-700 rounded mb-4"></div>
                    <div className="h-40 bg-gray-900 rounded">
                      {/* Chart bars */}
                      <div className="flex items-end h-full space-x-2 p-4">
                        {[30, 60, 45, 80, 65, 90, 50].map((height, i) => (
                          <div
                            key={i}
                            className="flex-1 bg-gradient-to-t from-blue-500 to-purple-500 rounded-t"
                            style={{ height: `${height}%` }}
                          ></div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  {/* Recent activity */}
                  <div className="bg-gray-800 rounded-lg p-4">
                    <div className="h-4 w-32 bg-gray-700 rounded mb-4"></div>
                    <div className="space-y-3">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center">
                          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-3"></div>
                          <div className="flex-1">
                            <div className="h-3 w-3/4 bg-gray-700 rounded mb-1"></div>
                            <div className="h-2 w-1/2 bg-gray-800 rounded"></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-2xl opacity-20"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-2xl opacity-20"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;