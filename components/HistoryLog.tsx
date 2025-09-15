import React from 'react';
import { Report } from '../types';
import { CheckCircleIcon } from './IconComponents';

const HistoryLog: React.FC<{ history: Report['history'] }> = ({ history }) => {
  return (
    <div className="mt-3 pt-3 border-t border-dashed">
      <h5 className="text-xs font-bold text-gray-500 mb-2 uppercase tracking-wide">Riwayat Status</h5>
      <ul className="space-y-2">
        {history.map((entry, index) => (
          <li key={index} className="flex items-center text-xs">
            <CheckCircleIcon className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
            <div className="flex-grow">
              <span className="font-semibold text-gray-700">{entry.status}</span>
              <span className="text-gray-500 ml-2">
                ({new Date(entry.timestamp).toLocaleString()})
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HistoryLog;
