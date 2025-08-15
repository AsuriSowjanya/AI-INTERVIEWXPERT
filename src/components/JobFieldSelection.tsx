import React from 'react';
import { Brain, Code, Briefcase, Megaphone, Shield, ArrowRight, ArrowLeft } from 'lucide-react';
import { JobField } from '../App';

interface JobFieldSelectionProps {
  onNext: () => void;
  onFieldSelect: (field: JobField) => void;
  selectedField?: JobField;
}

const jobFields = [
  {
    id: 'ai-data-science' as JobField,
    title: 'AI & Data Science',
    description: 'Machine Learning, Data Analysis, AI Engineering',
    icon: Brain,
    color: 'from-purple-500 to-indigo-600',
    bgColor: 'bg-purple-50',
    iconColor: 'text-purple-600'
  },
  {
    id: 'software-cloud' as JobField,
    title: 'Software & Cloud',
    description: 'Full Stack Development, DevOps, Cloud Architecture',
    icon: Code,
    color: 'from-blue-500 to-cyan-600',
    bgColor: 'bg-blue-50',
    iconColor: 'text-blue-600'
  },
  {
    id: 'business-product' as JobField,
    title: 'Business & Product',
    description: 'Product Management, Business Analysis, Strategy',
    icon: Briefcase,
    color: 'from-green-500 to-teal-600',
    bgColor: 'bg-green-50',
    iconColor: 'text-green-600'
  },
  {
    id: 'marketing-content' as JobField,
    title: 'Marketing & Content',
    description: 'Digital Marketing, Content Strategy, Social Media',
    icon: Megaphone,
    color: 'from-orange-500 to-red-600',
    bgColor: 'bg-orange-50',
    iconColor: 'text-orange-600'
  },
  {
    id: 'cybersecurity-it' as JobField,
    title: 'Cybersecurity & IT',
    description: 'Information Security, Network Administration, IT Support',
    icon: Shield,
    color: 'from-gray-500 to-slate-600',
    bgColor: 'bg-gray-50',
    iconColor: 'text-gray-600'
  }
];

const JobFieldSelection: React.FC<JobFieldSelectionProps> = ({ 
  onNext, 
  onFieldSelect, 
  selectedField 
}) => {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-6xl mx-auto text-center">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Choose Your <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">Field</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Select the job field you're preparing for. Our AI will customize questions and feedback specifically for your chosen domain.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {jobFields.map((field) => {
            const IconComponent = field.icon;
            const isSelected = selectedField === field.id;

            return (
              <div
                key={field.id}
                onClick={() => onFieldSelect(field.id)}
                className={`relative cursor-pointer group ${field.bgColor} rounded-2xl p-8 transition-all duration-300 transform hover:scale-105 hover:shadow-xl ${
                  isSelected 
                    ? 'ring-4 ring-purple-300 shadow-xl scale-105' 
                    : 'hover:shadow-lg'
                }`}
              >
                {isSelected && (
                  <div className="absolute top-4 right-4">
                    <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center">
                      <ArrowRight className="w-3 h-3 text-white" />
                    </div>
                  </div>
                )}

                <div className={`w-16 h-16 ${field.bgColor} rounded-xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className={`w-8 h-8 ${field.iconColor}`} />
                </div>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">{field.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{field.description}</p>
              </div>
            );
          })}
        </div>

        {selectedField && (
          <div className="flex justify-center space-x-4">
            <button
              onClick={onNext}
              className="group relative inline-flex items-center px-8 py-3 text-lg font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full hover:from-purple-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Continue
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>
        )}

        {!selectedField && (
          <div className="text-gray-500 text-sm">
            Please select a field to continue
          </div>
        )}
      </div>
    </div>
  );
};

export default JobFieldSelection;