const About = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">About Us</h1>
          <p className="text-xl text-gray-600">
            Learn more about our mission and values
          </p>
        </div>

        <div className="prose prose-lg mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-gray-600 mb-6">
              We are dedicated to providing modern, scalable, and secure web applications 
              that help businesses streamline their operations and improve productivity.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">What We Offer</h2>
            <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
              <li>Role-based authentication and authorization</li>
              <li>Responsive and modern user interface</li>
              <li>Comprehensive dashboard and analytics</li>
              <li>Scalable architecture and clean code</li>
              <li>Mobile-first responsive design</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">Technology Stack</h2>
            <p className="text-gray-600 mb-4">
              This application is built using modern web technologies:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>React 18 with Hooks and Context API</li>
              <li>Vite for fast development and building</li>
              <li>TailwindCSS for styling</li>
              <li>React Router for navigation</li>
              <li>Lucide React for icons</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
