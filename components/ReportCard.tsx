import React, { useState } from 'react';
import { Report, Urgency, Category, Status, UserRole } from '../types';
import { WrenchScrewdriverIcon, CheckBadgeIcon, CheckCircleIcon } from './IconComponents';
import StatusTracker from './StatusTracker';
import HistoryLog from './HistoryLog';

interface ReportCardProps {
  report: Report;
  onUpdateStatus: (reportId: string, newStatus: Status) => void;
}

const getUrgencyColor = (urgency: Urgency) => {
  switch (urgency) {
    case Urgency.High:
      return 'bg-red-100 text-red-800';
    case Urgency.Medium:
      return 'bg-yellow-100 text-yellow-800';
    case Urgency.Low:
      return 'bg-green-100 text-green-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const getCategoryColor = (category: Category) => {
   switch (category) {
    case Category.Plumbing:
      return 'bg-sky-100 text-sky-800';
    case Category.Electrical:
      return 'bg-orange-100 text-orange-800';
    case Category.Furniture:
        return 'bg-amber-100 text-amber-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const getRoleColor = (role: UserRole) => {
    switch (role) {
        case UserRole.Dosen:
            return 'bg-purple-100 text-purple-800';
        case UserRole.Mahasiswa:
            return 'bg-indigo-100 text-indigo-800';
        case UserRole.Pegawai:
            return 'bg-teal-100 text-teal-800';
        default:
            return 'bg-gray-100 text-gray-800';
    }
}


const ReportCard: React.FC<ReportCardProps> = ({ report, onUpdateStatus }) => {
  const [showHistory, setShowHistory] = useState(false);
  
  return (
    <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow duration-300 flex flex-col justify-between">
      <div>
        <div className="flex justify-between items-start mb-2">
            <h3 className="font-bold text-gray-800 pr-2">{report.location}</h3>
            <div className="flex-shrink-0 flex items-center gap-2">
                <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${getUrgencyColor(report.urgency)}`}>
                    {report.urgency}
                </span>
            </div>
        </div>
        <div className="flex items-center space-x-2 mb-3">
            <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${getCategoryColor(report.category)}`}>
            {report.category}
            </span>
            <p className="text-xs text-gray-500">{new Date(report.timestamp).toLocaleString()}</p>
        </div>

        <p className="text-sm text-gray-600 mb-3">{report.description}</p>
        
        {report.photo && (
            <div className="mt-2 mb-3">
                <img 
                    src={report.photo} 
                    alt="Lampiran Laporan" 
                    className="rounded-lg max-h-48 w-full object-cover cursor-pointer" 
                    onClick={() => {
                        const newWindow = window.open();
                        newWindow?.document.write(`<body style="margin:0;"><img src="${report.photo}" style="width:100%; height:auto;"></body>`);
                    }}
                />
            </div>
        )}

        <StatusTracker status={report.status} />

        <div className="text-center mt-2">
            <button
                onClick={() => setShowHistory(!showHistory)}
                className="text-xs font-medium text-orange-600 hover:text-orange-800 focus:outline-none"
                aria-expanded={showHistory}
            >
                {showHistory ? 'Sembunyikan Riwayat' : 'Tampilkan Riwayat'}
            </button>
        </div>
        {showHistory && <HistoryLog history={report.history} />}
      </div>
      
      <div className="border-t pt-3 mt-3">
        <div className="flex justify-between items-center">
             <div className="text-xs text-gray-500">
                Oleh: <span className="font-medium">{report.reporterName} ({report.reporterId})</span>
                <span className={`ml-2 text-xs font-medium px-2 py-0.5 rounded-full ${getRoleColor(report.reporterRole)}`}>{report.reporterRole}</span>
             </div>
             <div className="flex items-center gap-2">
                {report.status === Status.Received && (
                    <button onClick={() => onUpdateStatus(report.id, Status.InProgress)} className="flex items-center text-xs font-semibold text-yellow-700 bg-yellow-100 hover:bg-yellow-200 px-3 py-1 rounded-full transition-colors">
                        <WrenchScrewdriverIcon className="w-4 h-4 mr-1"/>
                        Proses Laporan
                    </button>
                )}
                {report.status === Status.InProgress && (
                     <button onClick={() => onUpdateStatus(report.id, Status.Completed)} className="flex items-center text-xs font-semibold text-green-700 bg-green-100 hover:bg-green-200 px-3 py-1 rounded-full transition-colors">
                        <CheckBadgeIcon className="w-4 h-4 mr-1"/>
                        Tandai Selesai
                    </button>
                )}
                {report.status === Status.Completed && (
                    <div className="flex items-center text-xs font-semibold text-gray-500">
                        <CheckCircleIcon className="w-4 h-4 mr-1 text-green-500"/>
                        Selesai
                    </div>
                )}
             </div>
        </div>
      </div>
    </div>
  );
};

export default ReportCard;