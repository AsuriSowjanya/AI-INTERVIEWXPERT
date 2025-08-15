import React from 'react';
import { BookOpen, Target, ArrowRight, ArrowLeft, Clock, HelpCircle, Lock, Zap } from 'lucide-react';
import { InterviewMode } from '../App';

interface ModeSelectionProps {
  onNext: () => void;
  onBack: () => void;
  onModeSelect: (mode: InterviewMode) => void;
  selectedMode?: InterviewMode;
}

const ModeSelection: React.FC<ModeSelectionProps> = ({ 
  onNext, 
  onBack, 
  onModeSelect, 
  selectedMode 
}) => {
  const modes = [
    {
      id: 'practice' as InterviewMode,
      title: 'Practice Mode',
      subtitle: 'Perfect for Learning',
      description: 'Get hints, retries, and detailed explanations. Build your confidence with guided practice.',
      icon: BookOpen,
      color: 'from-green-500 to-teal-600',
      bgColor: 'bg-green-50',
      features: [
        { icon: HelpCircle, text: 'Hints available for tough questions' },
        { icon: Zap, text: 'Unlimited retries for better answers' },
        { icon: Clock, text: 'Flexible timing - take your time' }
      ]
    },
    {
      id: 'test' as InterviewMode,
      title: 'Test Mode',
      subtitle: 'Realistic Interview Simulation',
      description: 'Strict timing, no hints, locked answers. Experience what a real interview feels like.',
      icon: Target,
      color: 'from-red-500 to-orange-600',
      bgColor: 'bg-red-50',
      features: [
        { icon: Lock, text: 'Answers locked after submission' },
        { icon: Clock, text: 'Strict time limits per question' },
        { icon: Target, text: 'Realistic interview conditions' }
      ]
    }
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-6xl mx-auto text-center">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Choose Your <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">Mode</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Select how you'd like to practice. You can switch modes anytime during your preparation journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {modes.map((mode) => {
            const IconComponent = mode.icon;
            const isSelected = selectedMode === mode.id;

            return (
              <div
                key={mode.id}
                onClick={() => onModeSelect(mode.id)}
                className={`relative cursor-pointer group ${mode.bgColor} rounded-2xl p-8 transition-all duration-300 transform hover:scale-105 hover:shadow-xl ${
                  isSelected 
                    ? 'ring-4 ring-purple-300 shadow-xl scale-105' 
                    : 'hover:shadow-lg'
                }`}
              >
                {isSelected && (
                  <div className="absolute top-6 right-6">
                    <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                      <ArrowRight className="w-4 h-4 text-white" />
                    </div>
                  </div>
                )}

                <div className="text-center mb-6">
                  <div className={`w-20 h-20 ${mode.bgColor} rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className={`w-10 h-10 ${mode.id === 'practice' ? 'text-green-600' : 'text-red-600'}`} />
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{mode.title}</h3>
                  <p className={`text-sm font-medium mb-4 ${mode.id === 'practice' ? 'text-green-600' : 'text-red-600'}`}>
                    {mode.subtitle}
                  </p>
                  <p className="text-gray-600 mb-6">{mode.description}</p>
                </div>

                <div className="space-y-4">
                  {mode.features.map((feature, index) => {
                    const FeatureIcon = feature.icon;
                    return (
                      <div key={index} className="flex items-center text-left">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center mr-3 ${
                          mode.id === 'practice' ? 'bg-green-100' : 'bg-red-100'
                        }`}>
                          <FeatureIcon className={`w-4 h-4 ${
                            mode.id === 'practice' ? 'text-green-600' : 'text-red-600'
                          }`} />
                        </div>
                        <span className="text-gray-700 text-sm">{feature.text}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex justify-between">
          <button
            onClick={onBack}
            className="inline-flex items-center px-6 py-3 text-lg font-semibold text-gray-600 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors duration-300"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </button>

          {selectedMode && (
            <button
              onClick={onNext}
              className="inline-flex items-center px-8 py-3 text-lg font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full hover:from-purple-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Start Interview
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
          )}
        </div>

        {!selectedMode && (
          <div className="text-gray-500 text-sm">
            Please select a mode to continue
          </div>
        )}
      </div>
    </div>
  );
};

export default ModeSelection;