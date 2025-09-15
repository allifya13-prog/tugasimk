
import React from 'react';
import { Report, Status } from '../types';
import ReportCard from './ReportCard';
import { ListIcon } from './IconComponents';

interface ReportListProps {
  reports: Report[];
  onUpdateStatus: (reportId: string, newStatus: Status) => void;
}

const ReportList: React.FC<ReportListProps> = ({ reports, onUpdateStatus }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg h-full">
      <div className="flex items-center mb-4">
        <ListIcon className="w-6 h-6 text-gray-700 mr-2"/>
        <h2 className="text-xl font-bold text-gray-800">Daftar Laporan Terkirim</h2>
      </div>
      {reports.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-gray-500">Belum ada laporan yang dibuat.</p>
        </div>
      ) : (
        <div className="space-y-4 h-[calc(100vh-180px)] overflow-y-auto pr-2">
          {reports.map((report) => (
            <ReportCard key={report.id} report={report} onUpdateStatus={onUpdateStatus} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ReportList;