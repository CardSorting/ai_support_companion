import { Button } from '../UI/Button';

export const CTAs = () => {
  return (
    <div className="bg-indigo-50">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8 lg:flex lg:items-center lg:justify-between">
        <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          <span className="block">Ready to start your adventure?</span>
          <span className="block text-indigo-600">Begin your journey today.</span>
        </h2>
        <div className="mt-8 flex lg:mt-0 lg:flex-shrink-0">
          <div className="inline-flex rounded-md shadow">
            <Button className="px-8 py-3">
              Start Your Free Adventure
            </Button>
          </div>
          <div className="ml-3 inline-flex">
            <Button variant="outline" className="px-8 py-3">
              Learn More
            </Button>
          </div>
        </div>
      </div>
      
      {/* Free tier features */}
      <div className="max-w-7xl mx-auto pb-12 px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Start for free and get access to:</h3>
          <ul className="space-y-4">
            {[
              "Create and interact with basic AI companions",
              "Access to standard story templates",
              "Join the community of storytellers",
              "Basic character customization options"
            ].map((feature, index) => (
              <li key={index} className="flex items-start">
                <div className="flex-shrink-0">
                  <svg className="h-6 w-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="ml-3 text-base text-gray-700">{feature}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
