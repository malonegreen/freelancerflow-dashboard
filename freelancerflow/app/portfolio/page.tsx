import PortfolioProjects from "@/components/PortfolioProjects";

export default function PortfolioPage() {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            My <span className="gradient-text">Portfolio</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
            A collection of projects showcasing my expertise in automation, AI systems, 
            and custom development. Each project demonstrates problem-solving skills 
            and technical proficiency.
          </p>
        </div>
        
        <PortfolioProjects />
      </div>
    </div>
  );
}