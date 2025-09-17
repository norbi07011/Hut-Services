import React from 'react';

interface TestimonialCardProps {
  quote: string;
  author: string;
  authorTitle: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ quote, author, authorTitle }) => {
  return (
    <div className="glowing-border bg-gray-800 p-8 rounded-lg border border-gray-700 relative transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl hover:shadow-green-600/40 hover:border-green-500 group h-full flex flex-col">
        <svg className="absolute top-4 left-4 h-8 w-8 text-red-500/20 transition-colors group-hover:text-green-500/50" fill="currentColor" viewBox="0 0 32 32">
            <path d="M9.33 2C5.33 2 2 5.33 2 9.33c0 2.5 1.25 4.7 3.17 6.17L2 22h6v-6H5.2c-.1-.3-.2-.6-.2-1 0-2.2 1.8-4 4-4s4 1.8 4 4-1.8 4-4 4v2c3.3 0 6-2.7 6-6 0-4.4-3.6-7.33-7.67-7.33zM25.33 2C21.33 2 18 5.33 18 9.33c0 2.5 1.25 4.7 3.17 6.17L18 22h6v-6h-2.8c-.1-.3-.2-.6-.2-1 0-2.2 1.8-4 4-4s4 1.8 4 4-1.8 4-4 4v2c3.3 0 6-2.7 6-6 0-4.4-3.6-7.33-7.67-7.33z"></path>
        </svg>
        <div className="flex-grow">
          <p className="text-gray-300 italic mb-6 relative z-10">"{quote}"</p>
        </div>
      <p className="text-red-400 font-bold text-end self-end">
        - {author}, <span className="font-normal text-gray-400">{authorTitle}</span>
        </p>
    </div>
  );
};

export default TestimonialCard;