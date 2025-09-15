import React from 'react';
import { Status } from '../types';

const StatusTracker: React.FC<{ status: Status }> = ({ status }) => {
    const statusIndex = {
        [Status.Received]: 0,
        [Status.InProgress]: 1,
        [Status.Completed]: 2,
    }[status];

    const steps = [Status.Received, Status.InProgress, Status.Completed];

    return (
        <div className="w-full pt-4 pb-2 px-2 mt-2 border-t">
             <h4 className="text-xs font-bold text-gray-600 mb-3 uppercase tracking-wider">Tracking Status</h4>
            <div className="flex items-start">
                {steps.map((step, index) => (
                    <React.Fragment key={step}>
                        <div className="flex-1 flex flex-col items-center">
                            <div className={`w-7 h-7 rounded-full flex items-center justify-center border-2 ${index <= statusIndex ? 'bg-orange-500 border-orange-600' : 'bg-gray-200 border-gray-300'}`}>
                                {index < statusIndex && (
                                     <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                                )}
                                {index === statusIndex && (
                                     <div className="w-3 h-3 bg-white rounded-full"></div>
                                )}
                            </div>
                            <p className={`text-xs mt-2 text-center ${index <= statusIndex ? 'font-semibold text-gray-800' : 'text-gray-500'}`}>{step}</p>
                        </div>
                        {index < steps.length - 1 && (
                            <div className="flex-1" style={{minWidth: '40px'}}>
                                <div className={`w-full h-1 mt-3 ${index < statusIndex ? 'bg-orange-500' : 'bg-gray-300'}`}></div>
                            </div>
                        )}
                    </React.Fragment>
                ))}
            </div>
        </div>
    )
}

export default StatusTracker;