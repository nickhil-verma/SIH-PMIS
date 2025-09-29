// src/components/MainContentArea.js

import React from "react";
import { FileText, Shield, CheckCircle, AlertCircle } from "lucide-react";

// Helper component (Keeping it internal for simplicity, but could be separate)
const ProgressStep = ({ step, title, isActive, isCompleted }) => {
  return (
    <div className="flex flex-col items-center">
      <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm font-medium ${
        isCompleted ? 'bg-green-500 border-green-500 text-white' :
        isActive ? 'bg-orange-500 border-orange-500 text-white' :
        'bg-gray-100 border-gray-300 text-gray-500'
      }`}>
        {isCompleted ? <CheckCircle className="w-4 h-4" /> : step}
      </div>
      <span className={`text-xs mt-1 text-center ${
        isActive ? 'text-orange-600 font-medium' : 'text-gray-500'
      }`}>
        {title}
      </span>
    </div>
  );
};

// Main Content Component
const MainContentArea = ({ t }) => {
  return (
    <div className="flex-1 p-6">
      {/* Progress Timeline */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between mb-8">
          <ProgressStep step={1} title={t.registration} isCompleted={true} />
          <div className="flex-1 h-px bg-orange-200 mx-4"></div>
          <ProgressStep step={2} title={t.profile} isActive={true} />
          <div className="flex-1 h-px bg-gray-200 mx-4"></div>
          <ProgressStep step={3} title={t.myApplications} />
          <div className="flex-1 h-px bg-gray-200 mx-4"></div>
          <ProgressStep step={4} title={t.offerAccepted} />
          <div className="flex-1 h-px bg-gray-200 mx-4"></div>
          <ProgressStep step={5} title={t.offerReceived} />
          <div className="flex-1 h-px bg-gray-200 mx-4"></div>
          <ProgressStep step={6} title={t.physicallyJoined} />
          <div className="flex-1 h-px bg-gray-200 mx-4"></div>
          <ProgressStep step={7} title={t.internshipStarted} />
          <div className="flex-1 h-px bg-gray-200 mx-4"></div>
          <ProgressStep step={8} title={t.internshipCompleted} />
        </div>
      </div>

      {/* Candidate Profile Form (e-KYC section) */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-blue-600 mb-6">{t.candidateProfile}</h2>
        
        {/* Profile Steps Navigation */}
        <div className="flex items-center space-x-8 mb-8 border-b border-gray-200 pb-4 overflow-x-auto">
          <div className="flex items-center space-x-2 min-w-max">
            <span className="w-6 h-6 bg-blue-600 text-white rounded-full text-sm flex items-center justify-center">1</span>
            <span className="text-blue-600 font-medium">{t.eKyc}</span>
          </div>
          <div className="flex items-center space-x-2 min-w-max">
            <span className="w-6 h-6 bg-gray-200 text-gray-600 rounded-full text-sm flex items-center justify-center">2</span>
            <span className="text-gray-600">{t.personalDetails}</span>
          </div>
          <div className="flex items-center space-x-2 min-w-max">
            <span className="w-6 h-6 bg-gray-200 text-gray-600 rounded-full text-sm flex items-center justify-center">3</span>
            <span className="text-gray-600">{t.contactDetails}</span>
          </div>
          <div className="flex items-center space-x-2 min-w-max">
            <span className="w-6 h-6 bg-gray-200 text-gray-600 rounded-full text-sm flex items-center justify-center">4</span>
            <span className="text-gray-600">{t.educationDetails}</span>
          </div>
          <div className="flex items-center space-x-2 min-w-max">
            <span className="w-6 h-6 bg-gray-200 text-gray-600 rounded-full text-sm flex items-center justify-center">5</span>
            <span className="text-gray-600">{t.bankDetails}</span>
          </div>
          <div className="flex items-center space-x-2 min-w-max">
            <span className="w-6 h-6 bg-gray-200 text-gray-600 rounded-full text-sm flex items-center justify-center">6</span>
            <span className="text-gray-600">{t.skillsExp}</span>
          </div>
        </div>

        {/* e-KYC Section Content */}
        <div>
          <h3 className="text-lg font-semibold text-blue-600 mb-6">{t.aadhaarEKyc}</h3>
          
          <div className="grid grid-cols-2 gap-6">
            {/* Aadhaar e-KYC Card */}
            <div className="border-2 border-dashed border-orange-200 rounded-lg p-6 text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <FileText className="w-6 h-6 text-orange-600" />
              </div>
              <h4 className="font-medium text-gray-900 mb-2">Aadhaar e-KYC</h4>
              <button className="text-orange-600 hover:text-orange-700 text-sm">
                Click to upload
              </button>
            </div>

            {/* Digilocker Card */}
            <div className="border-2 border-dashed border-blue-200 rounded-lg p-6 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Shield className="w-6 h-6 text-blue-600" />
              </div>
              <h4 className="font-medium text-gray-900 mb-2">{t.digilocker}</h4>
              <div className="flex items-center justify-center space-x-2">
                <div className="w-4 h-4 bg-blue-600 rounded-full"></div>
                <span className="text-sm text-gray-600">Connected</span>
              </div>
            </div>
          </div>

          {/* Aadhaar Number Input */}
          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t.aadhaarNumber} *
            </label>
            <input
              type="text"
              placeholder="Enter Aadhaar Number"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContentArea;