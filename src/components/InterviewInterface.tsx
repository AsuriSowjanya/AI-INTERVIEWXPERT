import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, MessageSquare, Clock, Volume2, VolumeX, SkipForward, ArrowLeft } from 'lucide-react';
import { UserProfile } from '../App';

interface InterviewInterfaceProps {
  userProfile: UserProfile;
  onComplete: (answers: UserProfile['answers'], scores: UserProfile['scores']) => void;
  onBack: () => void;
}

const InterviewInterface: React.FC<InterviewInterfaceProps> = ({ 
  userProfile, 
  onComplete, 
  onBack 
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [timeLeft, setTimeLeft] = useState(60);
  const [interfaceMode, setInterfaceMode] = useState<'voice' | 'text'>('voice');
  const [confidence, setConfidence] = useState(75);
  const [answers, setAnswers] = useState<UserProfile['answers']>([]);

  const recognitionRef = useRef<any>(null);
  const synthesisRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Sample questions based on field
  const getQuestions = () => {
    const fieldQuestions = {
      'ai-data-science': [
        "Tell me about a challenging data science project you've worked on.",
        "How would you handle missing data in a dataset?",
        "Explain the bias-variance tradeoff in machine learning.",
        "Describe your experience with deep learning frameworks.",
        "How do you evaluate the performance of a machine learning model?"
      ],
      'software-cloud': [
        "Describe your experience with cloud platforms and services.",
        "How would you design a scalable web application?",
        "Explain the difference between SQL and NoSQL databases.",
        "Tell me about a time you optimized application performance.",
        "How do you ensure code quality in a team environment?"
      ]
    };

    return fieldQuestions[userProfile.selectedField as keyof typeof fieldQuestions] || [
      "Tell me about yourself and your career goals.",
      "Describe a challenging project you've worked on.",
      "How do you handle working under pressure?",
      "What are your greatest strengths and weaknesses?",
      "Where do you see yourself in 5 years?"
    ];
  };

  const questions = getQuestions();
  const currentQuestion = questions[currentQuestionIndex];

  useEffect(() => {
    // Initialize speech recognition
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      
      recognitionRef.current.onresult = (event: any) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        setCurrentAnswer(transcript);
        
        // Update confidence based on speech clarity (mock calculation)
        const words = transcript.split(' ').length;
        const newConfidence = Math.min(95, 60 + (words * 2));
        setConfidence(newConfidence);
      };
    }

    // Speak first question
    speakQuestion(currentQuestion);

    // Timer
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleNextQuestion();
          return 60;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(timer);
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      if (synthesisRef.current) {
        speechSynthesis.cancel();
      }
    };
  }, [currentQuestionIndex]);

  const speakQuestion = (question: string) => {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(question);
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 0.8;
      
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      
      synthesisRef.current = utterance;
      speechSynthesis.speak(utterance);
    }
  };

  const toggleRecording = () => {
    if (!recognitionRef.current) return;

    if (isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
    } else {
      recognitionRef.current.start();
      setIsRecording(true);
    }
  };

  const toggleSpeech = () => {
    if (isSpeaking) {
      speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      speakQuestion(currentQuestion);
    }
  };

  const handleNextQuestion = () => {
    const newAnswer = {
      question: currentQuestion,
      answer: currentAnswer,
      timeSpent: 60 - timeLeft,
      confidence: confidence,
      method: interfaceMode
    };

    const updatedAnswers = [...answers, newAnswer];
    setAnswers(updatedAnswers);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setCurrentAnswer('');
      setTimeLeft(60);
      setConfidence(75);
    } else {
      // Interview complete
      const scores = calculateScores(updatedAnswers);
      onComplete(updatedAnswers, scores);
    }
  };

  const calculateScores = (answers: UserProfile['answers']) => {
    // Mock scoring algorithm
    const avgConfidence = answers.reduce((sum, a) => sum + a.confidence, 0) / answers.length;
    const avgWordCount = answers.reduce((sum, a) => sum + a.answer.split(' ').length, 0) / answers.length;
    
    return {
      commonSense: Math.min(100, Math.floor(avgWordCount * 2 + Math.random() * 20)),
      communication: Math.floor(avgConfidence + Math.random() * 10),
      technicalSkill: Math.min(100, Math.floor(avgWordCount * 1.5 + Math.random() * 25)),
      subjectKnowledge: Math.min(100, Math.floor(avgWordCount * 2.2 + Math.random() * 15)),
      confidence: Math.floor(avgConfidence)
    };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <button
                onClick={onBack}
                className="p-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                <ArrowLeft className="w-6 h-6" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">AI Interview Session</h1>
                <p className="text-gray-600">Question {currentQuestionIndex + 1} of {questions.length}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className="flex items-center text-purple-600">
                  <Clock className="w-5 h-5 mr-2" />
                  <span className="text-2xl font-bold">{timeLeft}s</span>
                </div>
                <p className="text-sm text-gray-600">Time remaining</p>
              </div>
              
              <div className="text-right">
                <div className="text-2xl font-bold text-indigo-600">{confidence}%</div>
                <p className="text-sm text-gray-600">Confidence</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Question Panel */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Current Question</h2>
                  <p className="text-lg text-gray-700 leading-relaxed">{currentQuestion}</p>
                </div>
                
                <button
                  onClick={toggleSpeech}
                  className={`p-3 rounded-full transition-all duration-300 ${
                    isSpeaking 
                      ? 'bg-red-100 text-red-600 hover:bg-red-200' 
                      : 'bg-purple-100 text-purple-600 hover:bg-purple-200'
                  }`}
                >
                  {isSpeaking ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
                </button>
              </div>

              {/* Interface Mode Toggle */}
              <div className="flex bg-gray-100 rounded-full p-1 mb-6">
                <button
                  onClick={() => setInterfaceMode('voice')}
                  className={`flex-1 flex items-center justify-center py-3 px-4 rounded-full transition-all duration-300 ${
                    interfaceMode === 'voice'
                      ? 'bg-white text-purple-600 shadow-sm'
                      : 'text-gray-600 hover:text-purple-600'
                  }`}
                >
                  <Mic className="w-5 h-5 mr-2" />
                  Voice Mode
                </button>
                <button
                  onClick={() => setInterfaceMode('text')}
                  className={`flex-1 flex items-center justify-center py-3 px-4 rounded-full transition-all duration-300 ${
                    interfaceMode === 'text'
                      ? 'bg-white text-purple-600 shadow-sm'
                      : 'text-gray-600 hover:text-purple-600'
                  }`}
                >
                  <MessageSquare className="w-5 h-5 mr-2" />
                  Text Mode
                </button>
              </div>

              {/* Answer Input */}
              {interfaceMode === 'voice' ? (
                <div className="text-center">
                  <button
                    onClick={toggleRecording}
                    className={`relative w-24 h-24 rounded-full transition-all duration-300 transform hover:scale-105 ${
                      isRecording
                        ? 'bg-red-500 text-white shadow-lg'
                        : 'bg-purple-600 text-white hover:bg-purple-700 shadow-lg hover:shadow-xl'
                    }`}
                  >
                    {isRecording ? <MicOff className="w-10 h-10" /> : <Mic className="w-10 h-10" />}
                    {isRecording && (
                      <div className="absolute inset-0 rounded-full border-4 border-red-300 animate-pulse"></div>
                    )}
                  </button>
                  <p className="mt-4 text-gray-600">
                    {isRecording ? 'Listening... Speak your answer' : 'Click to start recording'}
                  </p>
                </div>
              ) : (
                <div>
                  <textarea
                    value={currentAnswer}
                    onChange={(e) => setCurrentAnswer(e.target.value)}
                    placeholder="Type your answer here..."
                    className="w-full h-32 p-4 border border-gray-300 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              )}

              {/* Current Answer Display */}
              {currentAnswer && (
                <div className="mt-6 p-4 bg-gray-50 rounded-xl">
                  <h3 className="text-sm font-semibold text-gray-900 mb-2">Your Answer:</h3>
                  <p className="text-gray-700">{currentAnswer}</p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex justify-end space-x-4 mt-6">
                {userProfile.interviewMode === 'practice' && (
                  <button className="px-6 py-3 text-purple-600 bg-purple-100 rounded-full hover:bg-purple-200 transition-colors duration-300">
                    Get Hint
                  </button>
                )}
                
                <button
                  onClick={handleNextQuestion}
                  className="flex items-center px-8 py-3 text-white bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full hover:from-purple-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  {currentQuestionIndex < questions.length - 1 ? (
                    <>
                      Next Question
                      <SkipForward className="w-5 h-5 ml-2" />
                    </>
                  ) : (
                    'Complete Interview'
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Side Panel */}
          <div className="space-y-6">
            {/* Progress */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Progress</h3>
              <div className="space-y-3">
                {questions.map((_, index) => (
                  <div
                    key={index}
                    className={`flex items-center space-x-3 ${
                      index < currentQuestionIndex ? 'text-green-600' : 
                      index === currentQuestionIndex ? 'text-purple-600' : 
                      'text-gray-400'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                      index < currentQuestionIndex ? 'bg-green-100' :
                      index === currentQuestionIndex ? 'bg-purple-100' :
                      'bg-gray-100'
                    }`}>
                      {index + 1}
                    </div>
                    <span className="text-sm">Question {index + 1}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Confidence Meter */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Confidence Meter</h3>
              <div className="relative">
                <div className="w-full bg-gray-200 rounded-full h-4">
                  <div 
                    className="bg-gradient-to-r from-purple-600 to-indigo-600 h-4 rounded-full transition-all duration-300"
                    style={{ width: `${confidence}%` }}
                  ></div>
                </div>
                <p className="text-center mt-2 text-sm text-gray-600">{confidence}% Confidence</p>
              </div>
            </div>

            {/* Tips */}
            {userProfile.interviewMode === 'practice' && (
              <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">💡 Tips</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Speak clearly and at a moderate pace</li>
                  <li>• Use specific examples from your experience</li>
                  <li>• Structure your answers with beginning, middle, and end</li>
                  <li>• Take a moment to think before responding</li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InterviewInterface;