import React, { useState } from 'react';
import { Mic, MessageSquare, Trophy, Brain, Star, Clock } from 'lucide-react';
import LandingPage from './components/LandingPage';
import JobFieldSelection from './components/JobFieldSelection';
import ResumeUpload from './components/ResumeUpload';
import ModeSelection from './components/ModeSelection';
import InterviewInterface from './components/InterviewInterface';
import ScoreboardPage from './components/ScoreboardPage';
import GuidancePage from './components/GuidancePage';

export type JobField = 'ai-data-science' | 'software-cloud' | 'business-product' | 'marketing-content' | 'cybersecurity-it';
export type InterviewMode = 'practice' | 'test';

export interface UserProfile {
  selectedField?: JobField;
  resumeData?: any;
  interviewMode?: InterviewMode;
  answers: Array<{
    question: string;
    answer: string;
    timeSpent: number;
    confidence: number;
    method: 'voice' | 'text';
  }>;
  scores?: {
    commonSense: number;
    communication: number;
    technicalSkill: number;
    subjectKnowledge: number;
    confidence: number;
  };
}

function App() {
  const [currentStep, setCurrentStep] = useState<'landing' | 'job-selection' | 'resume-upload' | 'mode-selection' | 'interview' | 'scoreboard' | 'guidance'>('landing');
  const [userProfile, setUserProfile] = useState<UserProfile>({
    answers: []
  });

  const handleStepChange = (step: typeof currentStep) => {
    setCurrentStep(step);
  };

  const updateUserProfile = (updates: Partial<UserProfile>) => {
    setUserProfile(prev => ({ ...prev, ...updates }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-lavender-50 to-indigo-50">
      {currentStep === 'landing' && (
        <LandingPage onNext={() => handleStepChange('job-selection')} />
      )}
      
      {currentStep === 'job-selection' && (
        <JobFieldSelection 
          onNext={() => handleStepChange('resume-upload')}
          onFieldSelect={(field) => updateUserProfile({ selectedField: field })}
          selectedField={userProfile.selectedField}
        />
      )}
      
      {currentStep === 'resume-upload' && (
        <ResumeUpload 
          onNext={() => handleStepChange('mode-selection')}
          onBack={() => handleStepChange('job-selection')}
          onResumeUpload={(data) => updateUserProfile({ resumeData: data })}
          selectedField={userProfile.selectedField}
        />
      )}
      
      {currentStep === 'mode-selection' && (
        <ModeSelection 
          onNext={() => handleStepChange('interview')}
          onBack={() => handleStepChange('resume-upload')}
          onModeSelect={(mode) => updateUserProfile({ interviewMode: mode })}
          selectedMode={userProfile.interviewMode}
        />
      )}
      
      {currentStep === 'interview' && (
        <InterviewInterface 
          userProfile={userProfile}
          onComplete={(answers, scores) => {
            updateUserProfile({ answers, scores });
            handleStepChange('scoreboard');
          }}
          onBack={() => handleStepChange('mode-selection')}
        />
      )}
      
      {currentStep === 'scoreboard' && (
        <ScoreboardPage 
          userProfile={userProfile}
          onNext={() => handleStepChange('guidance')}
          onRestart={() => {
            setUserProfile({ answers: [] });
            handleStepChange('landing');
          }}
        />
      )}
      
      {currentStep === 'guidance' && (
        <GuidancePage 
          userProfile={userProfile}
          onRestart={() => {
            setUserProfile({ answers: [] });
            handleStepChange('landing');
          }}
          onBack={() => handleStepChange('scoreboard')}
        />
      )}
    </div>
  );
}

export default App;