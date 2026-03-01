import AboutContent from "@/components/AboutContent";

export default function AboutPage() {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="gradient-text">Me</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
            Learn about my journey, expertise, and approach to building 
            automation systems that actually work.
          </p>
        </div>
        
        <AboutContent />
      </div>
    </div>
  );
}