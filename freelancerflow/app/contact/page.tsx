import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Get in <span className="gradient-text">Touch</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
            Ready to automate your business? Let's discuss your project and 
            how I can help you achieve your goals.
          </p>
        </div>
        
        <ContactForm />
      </div>
    </div>
  );
}