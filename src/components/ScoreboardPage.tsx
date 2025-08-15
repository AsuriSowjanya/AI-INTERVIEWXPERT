import React from 'react';
import { Trophy, Target, MessageSquare, Brain, Star, TrendingUp, Award, RotateCcw, ArrowRight } from 'lucide-react';
import { UserProfile } from '../App';

interface ScoreboardPageProps {
  userProfile: UserProfile;
  onNext: () => void;
  onRestart: () => void;
}

const ScoreboardPage: React.FC<ScoreboardPageProps> = ({ 
  userProfile, 
  onNext, 
  onRestart 
}) => {
  const scores = userProfile.scores || {
    commonSense: 75,
    communication: 82,
    technicalSkill: 68,
    subjectKnowledge: 79,
    confidence: 85
  };

  const overallScore = Math.round(
    (scores.commonSense + scores.communication + scores.technicalSkill + 
     scores.subjectKnowledge + scores.confidence) / 5
  );

  const benchmarkPercentile = Math.min(95, overallScore + Math.floor(Math.random() * 10));

  const categories = [
    {
      name: 'Common Sense',
      score: scores.commonSense,
      icon: Brain,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      name: 'Communication',
      score: scores.communication,
      icon: MessageSquare,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      name: 'Technical Skill',
      score: scores.technicalSkill,
      icon: Target,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50'
    },
    {
      name: 'Subject Knowledge',
      score: scores.subjectKnowledge,
      icon: Star,
      color: 'from-yellow-500 to-orange-600',
      bgColor: 'bg-yellow-50'
    },
    {
      name: 'Confidence',
      score: scores.confidence,
      icon: TrendingUp,
      color: 'from-indigo-500 to-purple-600',
      bgColor: 'bg-indigo-50'
    }
  ];

  const achievements = [
    {
      name: 'Fast Thinker',
      description: 'Quick and accurate responses',
      earned: userProfile.answers.some(a => a.timeSpent < 30),
      icon: '⚡'
    },
    {
      name: 'Calm Communicator',
      description: 'Maintained steady confidence',
      earned: scores.confidence > 80,
      icon: '🧘'
    },
    {
      name: 'Tech Guru',
      description: 'Excellent technical knowledge',
      earned: scores.technicalSkill > 75,
      icon: '💻'
    }
  ];

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl flex items-center justify-center transform rotate-3">
              <Trophy className="w-10 h-10 text-white" />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Interview <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">Complete!</span>
          </h1>
          
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md mx-auto">
            <div className="text-6xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-2">
              {overallScore}%
            </div>
            <p className="text-gray-600 mb-4">Overall Score</p>
            
            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-4">
              <p className="text-sm text-gray-700">
                <span className="font-semibold text-purple-600">You scored higher than {benchmarkPercentile}%</span> of candidates 
                in {userProfile.selectedField?.replace('-', ' & ').toUpperCase()}
              </p>
            </div>
          </div>
        </div>

        {/* Category Scores */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {categories.map((category, index) => {
            const IconComponent = category.icon;
            
            return (
              <div key={index} className={`${category.bgColor} rounded-2xl p-6 transition-transform duration-300 hover:scale-105`}>
                <div className="flex items-center mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-r ${category.color} rounded-xl flex items-center justify-center mr-4`}>
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{category.name}</h3>
                    <p className="text-2xl font-bold text-gray-800">{category.score}%</p>
                  </div>
                </div>
                
                <div className="w-full bg-white rounded-full h-3">
                  <div 
                    className={`bg-gradient-to-r ${category.color} h-3 rounded-full transition-all duration-1000`}
                    style={{ width: `${category.score}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Achievements */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Award className="w-7 h-7 text-purple-600 mr-3" />
            Achievements Unlocked
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <div 
                key={index} 
                className={`p-6 rounded-xl border-2 transition-all duration-300 ${
                  achievement.earned 
                    ? 'border-purple-200 bg-purple-50 shadow-md' 
                    : 'border-gray-200 bg-gray-50 opacity-50'
                }`}
              >
                <div className="text-center">
                  <div className="text-4xl mb-3">{achievement.icon}</div>
                  <h3 className={`text-lg font-semibold mb-2 ${
                    achievement.earned ? 'text-purple-900' : 'text-gray-600'
                  }`}>
                    {achievement.name}
                  </h3>
                  <p className="text-sm text-gray-600">{achievement.description}</p>
                  {achievement.earned && (
                    <div className="mt-3 inline-flex items-center text-purple-600 text-sm font-medium">
                      <Trophy className="w-4 h-4 mr-1" />
                      Earned!
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Performance Insights */}
        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Performance Insights</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Strengths</h3>
              <ul className="space-y-2">
                {categories
                  .filter(c => c.score >= 80)
                  .map((category, index) => (
                    <li key={index} className="flex items-center text-green-700">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      Excellent {category.name.toLowerCase()} skills
                    </li>
                  ))}
                {categories.filter(c => c.score >= 80).length === 0 && (
                  <li className="text-gray-600">Keep practicing to build your strengths!</li>
                )}
              </ul>
            </div>
            
            <div className="bg-white rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Areas for Improvement</h3>
              <ul className="space-y-2">
                {categories
                  .filter(c => c.score < 75)
                  .map((category, index) => (
                    <li key={index} className="flex items-center text-orange-700">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                      Focus on {category.name.toLowerCase()}
                    </li>
                  ))}
                {categories.filter(c => c.score < 75).length === 0 && (
                  <li className="text-gray-600">Great job! All areas are strong.</li>
                )}
              </ul>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4">
          <button
            onClick={onRestart}
            className="inline-flex items-center px-6 py-3 text-lg font-semibold text-gray-600 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors duration-300"
          >
            <RotateCcw className="w-5 h-5 mr-2" />
            Take Another Interview
          </button>
          
          <button
            onClick={onNext}
            className="inline-flex items-center px-8 py-3 text-lg font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full hover:from-purple-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Get Guidance
            <ArrowRight className="w-5 h-5 ml-2" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ScoreboardPage;