import React, { useState, useCallback } from 'react';
import { Upload, FileText, CheckCircle, AlertCircle, ArrowRight, ArrowLeft, Star } from 'lucide-react';
import { JobField } from '../App';

interface ResumeUploadProps {
  onNext: () => void;
  onBack: () => void;
  onResumeUpload: (data: any) => void;
  selectedField?: JobField;
}

const ResumeUpload: React.FC<ResumeUploadProps> = ({ 
  onNext, 
  onBack, 
  onResumeUpload, 
  selectedField 
}) => {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDragIn = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragOut = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files && files[0]) {
      handleFileUpload(files[0]);
    }
  }, []);

  const handleFileUpload = async (file: File) => {
    if (file.type !== 'application/pdf') {
      alert('Please upload a PDF file only.');
      return;
    }

    setUploadedFile(file);
    setIsAnalyzing(true);

    // Simulate AI analysis
    setTimeout(() => {
      const mockAnalysis = generateMockAnalysis(selectedField);
      setAnalysis(mockAnalysis);
      setIsAnalyzing(false);
      onResumeUpload({ fileName: file.name, analysis: mockAnalysis });
    }, 3000);
  };

  const generateMockAnalysis = (field?: JobField) => {
    const fieldSpecificAnalysis = {
      'ai-data-science': {
        missingKeywords: ['TensorFlow', 'PyTorch', 'Statistical Analysis', 'Model Deployment'],
        suggestions: [
          'Add more specific ML frameworks and libraries you\'ve worked with',
          'Include quantitative results from your data science projects',
          'Mention experience with cloud platforms like AWS or GCP'
        ],
        score: 72
      },
      'software-cloud': {
        missingKeywords: ['Kubernetes', 'Docker', 'CI/CD', 'Microservices'],
        suggestions: [
          'Include more details about your cloud architecture experience',
          'Add specific programming languages and frameworks',
          'Mention experience with version control and deployment tools'
        ],
        score: 78
      }
    };

    return fieldSpecificAnalysis[field as keyof typeof fieldSpecificAnalysis] || {
      missingKeywords: ['Leadership', 'Project Management', 'Problem Solving'],
      suggestions: [
        'Add more quantifiable achievements and results',
        'Include relevant certifications and training',
        'Highlight leadership and teamwork experiences'
      ],
      score: 75
    };
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Upload Your <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">Resume</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Our AI will analyze your resume and provide personalized interview questions based on your experience.
          </p>
        </div>

        {!uploadedFile && (
          <div
            className={`relative border-2 border-dashed rounded-2xl p-12 transition-all duration-300 ${
              isDragging
                ? 'border-purple-400 bg-purple-50 scale-105'
                : 'border-gray-300 hover:border-purple-400 hover:bg-purple-50'
            }`}
            onDragEnter={handleDragIn}
            onDragLeave={handleDragOut}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <div className="text-center">
              <Upload className={`w-16 h-16 mx-auto mb-4 ${isDragging ? 'text-purple-500' : 'text-gray-400'} transition-colors duration-300`} />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Drop your resume here
              </h3>
              <p className="text-gray-600 mb-6">
                or click to browse files (PDF only)
              </p>
              <input
                type="file"
                accept=".pdf"
                onChange={(e) => e.target.files && handleFileUpload(e.target.files[0])}
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="inline-flex items-center px-6 py-3 text-lg font-semibold text-purple-600 bg-purple-100 rounded-full hover:bg-purple-200 transition-colors duration-300 cursor-pointer"
              >
                Choose File
              </label>
            </div>
          </div>
        )}

        {uploadedFile && !analysis && (
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center justify-center mb-6">
              <FileText className="w-12 h-12 text-purple-600 mr-4" />
              <div className="text-left">
                <h3 className="text-lg font-semibold text-gray-900">{uploadedFile.name}</h3>
                <p className="text-gray-600">Analyzing your resume...</p>
              </div>
            </div>
            
            {isAnalyzing && (
              <div className="space-y-4">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-gradient-to-r from-purple-600 to-indigo-600 h-2 rounded-full animate-pulse" style={{width: '60%'}}></div>
                </div>
                <p className="text-sm text-gray-600">AI is reading and analyzing your resume...</p>
              </div>
            )}
          </div>
        )}

        {analysis && (
          <div className="bg-white rounded-2xl shadow-lg p-8 text-left">
            <div className="flex items-center mb-6">
              <CheckCircle className="w-8 h-8 text-green-500 mr-3" />
              <h3 className="text-2xl font-semibold text-gray-900">Analysis Complete</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-6">
                <div className="flex items-center mb-4">
                  <Star className="w-6 h-6 text-purple-600 mr-2" />
                  <h4 className="text-lg font-semibold text-gray-900">Resume Score</h4>
                </div>
                <div className="flex items-center">
                  <span className="text-3xl font-bold text-purple-600">{analysis.score}%</span>
                  <span className="text-gray-600 ml-2">for {selectedField?.replace('-', ' ')}</span>
                </div>
              </div>

              <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-6">
                <div className="flex items-center mb-4">
                  <AlertCircle className="w-6 h-6 text-orange-600 mr-2" />
                  <h4 className="text-lg font-semibold text-gray-900">Missing Keywords</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {analysis.missingKeywords.map((keyword: string, index: number) => (
                    <span key={index} className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm">
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mb-8">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">AI Recommendations</h4>
              <div className="space-y-3">
                {analysis.suggestions.map((suggestion: string, index: number) => (
                  <div key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mr-3 mt-2"></div>
                    <p className="text-gray-700">{suggestion}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-between">
              <button
                onClick={onBack}
                className="inline-flex items-center px-6 py-3 text-lg font-semibold text-gray-600 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors duration-300"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back
              </button>

              <button
                onClick={onNext}
                className="inline-flex items-center px-8 py-3 text-lg font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full hover:from-purple-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Continue to Interview Setup
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumeUpload;