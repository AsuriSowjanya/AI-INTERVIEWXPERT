import React from 'react';
import { BookOpen, ExternalLink, Lightbulb, Target, TrendingUp, RotateCcw, ArrowLeft } from 'lucide-react';
import { UserProfile } from '../App';

interface GuidancePageProps {
  userProfile: UserProfile;
  onRestart: () => void;
  onBack: () => void;
}

const GuidancePage: React.FC<GuidancePageProps> = ({ 
  userProfile, 
  onRestart, 
  onBack 
}) => {
  const scores = userProfile.scores || {
    commonSense: 75,
    communication: 82,
    technicalSkill: 68,
    subjectKnowledge: 79,
    confidence: 85
  };

  // Find lowest scoring areas for recommendations
  const weakestAreas = Object.entries(scores)
    .sort((a, b) => a[1] - b[1])
    .slice(0, 2)
    .map(([key]) => key);

  const recommendations = {
    commonSense: {
      courses: [
        { title: 'Critical Thinking and Problem Solving', platform: 'Coursera', url: '#' },
        { title: 'Logical Reasoning Skills', platform: 'Udemy', url: '#' }
      ],
      tips: [
        'Practice breaking down complex problems into smaller parts',
        'Read case studies relevant to your field',
        'Practice explaining technical concepts in simple terms'
      ]
    },
    communication: {
      courses: [
        { title: 'Effective Communication Skills', platform: 'LinkedIn Learning', url: '#' },
        { title: 'Public Speaking and Presentation', platform: 'Coursera', url: '#' }
      ],
      tips: [
        'Practice the STAR method for answering behavioral questions',
        'Record yourself speaking and analyze your tone and pace',
        'Join local speaking clubs like Toastmasters'
      ]
    },
    technicalSkill: {
      courses: [
        { title: 'Advanced Programming Concepts', platform: 'Udemy', url: '#' },
        { title: 'System Design Interview Prep', platform: 'Coursera', url: '#' }
      ],
      tips: [
        'Solve coding problems on platforms like LeetCode',
        'Build projects that showcase your technical skills',
        'Stay updated with the latest technologies in your field'
      ]
    },
    subjectKnowledge: {
      courses: [
        { title: 'Industry-Specific Knowledge', platform: 'edX', url: '#' },
        { title: 'Advanced Concepts in Your Field', platform: 'Coursera', url: '#' }
      ],
      tips: [
        'Read industry publications and research papers',
        'Follow thought leaders in your field on LinkedIn',
        'Attend virtual conferences and webinars'
      ]
    },
    confidence: {
      courses: [
        { title: 'Building Self-Confidence', platform: 'Udemy', url: '#' },
        { title: 'Interview Confidence Masterclass', platform: 'Coursera', url: '#' }
      ],
      tips: [
        'Practice mock interviews regularly',
        'Prepare specific examples of your achievements',
        'Focus on your body language and posture'
      ]
    }
  };

  const generalTips = [
    {
      title: 'Practice Regularly',
      description: 'Use our AI interview assistant weekly to build consistency',
      icon: Target
    },
    {
      title: 'Get Feedback',
      description: 'Ask peers and mentors to conduct mock interviews',
      icon: TrendingUp
    },
    {
      title: 'Stay Updated',
      description: 'Keep up with industry trends and news',
      icon: Lightbulb
    }
  ];

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Your <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">Guidance</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Personalized recommendations to help you improve and excel in your next interview.
          </p>
        </div>

        {/* Personalized Recommendations */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Target className="w-7 h-7 text-purple-600 mr-3" />
            Focus Areas for Improvement
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {weakestAreas.map((area, index) => {
              const areaData = recommendations[area as keyof typeof recommendations];
              const displayName = area.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
              
              return (
                <div key={index} className="bg-white rounded-2xl shadow-lg p-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">
                    Improve Your {displayName}
                  </h3>
                  
                  {/* Recommended Courses */}
                  <div className="mb-6">
                    <h4 className="text-lg font-medium text-gray-800 mb-3 flex items-center">
                      <BookOpen className="w-5 h-5 text-purple-600 mr-2" />
                      Recommended Courses
                    </h4>
                    <div className="space-y-3">
                      {areaData.courses.map((course, courseIndex) => (
                        <div key={courseIndex} className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                          <div>
                            <p className="font-medium text-gray-900">{course.title}</p>
                            <p className="text-sm text-gray-600">{course.platform}</p>
                          </div>
                          <ExternalLink className="w-4 h-4 text-purple-600" />
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* AI Tips */}
                  <div>
                    <h4 className="text-lg font-medium text-gray-800 mb-3 flex items-center">
                      <Lightbulb className="w-5 h-5 text-purple-600 mr-2" />
                      AI Tips
                    </h4>
                    <ul className="space-y-2">
                      {areaData.tips.map((tip, tipIndex) => (
                        <li key={tipIndex} className="flex items-start">
                          <div className="w-2 h-2 bg-purple-600 rounded-full mr-3 mt-2"></div>
                          <p className="text-gray-700 text-sm">{tip}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* General Tips */}
        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">General Interview Tips</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {generalTips.map((tip, index) => {
              const IconComponent = tip.icon;
              
              return (
                <div key={index} className="bg-white rounded-xl p-6 text-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-6 h-6 text-purple-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{tip.title}</h3>
                  <p className="text-gray-600 text-sm">{tip.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Interview Replay */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Interview Replay</h2>
          
          <div className="bg-gray-50 rounded-xl p-6">
            <p className="text-gray-700 mb-4">
              Your interview session has been saved. You can review your answers and track your progress over time.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="font-medium text-gray-900">Total Questions:</span>
                <span className="ml-2 text-gray-600">{userProfile.answers.length}</span>
              </div>
              <div>
                <span className="font-medium text-gray-900">Voice Responses:</span>
                <span className="ml-2 text-gray-600">
                  {userProfile.answers.filter(a => a.method === 'voice').length}
                </span>
              </div>
              <div>
                <span className="font-medium text-gray-900">Text Responses:</span>
                <span className="ml-2 text-gray-600">
                  {userProfile.answers.filter(a => a.method === 'text').length}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <button
            onClick={onBack}
            className="inline-flex items-center px-6 py-3 text-lg font-semibold text-gray-600 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors duration-300"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Scores
          </button>
          
          <button
            onClick={onRestart}
            className="inline-flex items-center px-8 py-3 text-lg font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full hover:from-purple-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <RotateCcw className="w-5 h-5 mr-2" />
            Start New Interview
          </button>
        </div>
      </div>
    </div>
  );
};

export default GuidancePage;