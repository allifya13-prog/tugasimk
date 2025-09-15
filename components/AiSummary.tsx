
import React from 'react';
import { AiAnalysis } from '../types';
import { CheckCircleIcon, SparklesIcon } from './IconComponents';

interface AiSummaryProps {
  analysis: AiAnalysis | null;
}

const getPriorityColor = (priority: string) => {
    switch (priority) {
        case 'Kritis':
            return 'bg-red-500 text-white';
        case 'Tinggi':
            return 'bg-red-200 text-red-900';
        case 'Sedang':
            return 'bg-yellow-200 text-yellow-900';
        case 'Rendah':
            return 'bg-green-200 text-green-900';
        default:
            return 'bg-gray-200 text-gray-900';
    }
};

const AiSummary: React.FC<AiSummaryProps> = ({ analysis }) => {
  if (!analysis) return null;

  return (
    <div className="mt-6 bg-orange-50 border-l-4 border-orange-500 text-orange-900 p-4 rounded-r-lg shadow-md" role="alert">
        <div className="flex items-center mb-3">
             <CheckCircleIcon className="w-6 h-6 text-green-500 mr-3"/>
             <p className="font-bold text-lg text-green-700">Laporan Berhasil Dikirim!</p>
        </div>
        <p className="text-sm mb-4">{analysis.confirmationMessage}</p>

        <div className="bg-white p-4 rounded-lg border border-orange-200">
            <div className="flex items-center mb-2">
                <SparklesIcon className="w-5 h-5 text-orange-500 mr-2"/>
                <h4 className="font-semibold text-gray-800">Analisis AI</h4>
            </div>
            
            <div className="space-y-2 text-sm">
                <div>
                    <span className="font-semibold">Ringkasan:</span>
                    <p className="text-gray-700 italic">{analysis.summary}</p>
                </div>
                <div>
                     <span className="font-semibold">Saran Prioritas:</span>
                     <span className={`ml-2 text-xs font-bold px-3 py-1 rounded-full ${getPriorityColor(analysis.suggestedPriority)}`}>
                        {analysis.suggestedPriority}
                    </span>
                </div>
            </div>
        </div>
    </div>
  );
};

export default AiSummary;