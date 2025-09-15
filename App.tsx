import React, { useState } from 'react';
import Header from './components/Header';
import ReportForm from './components/ReportForm';
import ReportList from './components/ReportList';
import AiSummary from './components/AiSummary';
import { ExclamationTriangleIcon } from './components/IconComponents';
import { Report, AiAnalysis, Status, UserRole } from './types';
import { analyzeReport } from './services/geminiService';
import LoginPage from './components/LoginPage';

interface User {
  username: string;
  role: UserRole;
}

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [reports, setReports] = useState<Report[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<AiAnalysis | null>(null);

  const handleLoginSuccess = (userData: User) => {
      setUser(userData);
  };

  const handleLogout = () => {
      setUser(null);
      // Optionally reset other state on logout
      setReports([]);
      setAiAnalysis(null);
      setError(null);
  };

  const handleUpdateStatus = (reportId: string, newStatus: Status) => {
    setReports(prevReports =>
      prevReports.map(report =>
        report.id === reportId 
        ? { 
            ...report, 
            status: newStatus,
            history: [...report.history, { status: newStatus, timestamp: new Date().toISOString() }]
          } 
        : report
      )
    );
  };

  const handleSubmitReport = async (newReportData: Omit<Report, 'id' | 'timestamp' | 'status' | 'reporterName' | 'reporterRole' | 'history'>) => {
    if (!user) {
        setError("Sesi Anda telah berakhir. Silakan login kembali.");
        return;
    }
    setIsLoading(true);
    setError(null);
    setAiAnalysis(null);

    const fullReportData = {
        ...newReportData,
        reporterName: user.username,
        reporterRole: user.role,
    };

    try {
        const analysis = await analyzeReport(fullReportData);
        setAiAnalysis(analysis);
        
        const timestamp = new Date().toISOString();
        const newReport: Report = {
            ...fullReportData,
            id: timestamp + Math.random(),
            timestamp: timestamp,
            status: Status.Received, // Default status
            history: [{ status: Status.Received, timestamp: timestamp }], // Initial history entry
            photo: newReportData.photo && newReportData.photoMimeType ? `data:${newReportData.photoMimeType};base64,${newReportData.photo}` : undefined,
        };

        setReports(prevReports => [newReport, ...prevReports]);

    } catch (e) {
        if (e instanceof Error) {
            setError(e.message);
        } else {
            setError("Terjadi kesalahan yang tidak diketahui.");
        }
    } finally {
        setIsLoading(false);
    }
  };

  if (!user) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-orange-50">
      <Header isLoggedIn={!!user} onLogout={handleLogout} />
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {error && (
            <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md mb-4 flex items-center" role="alert">
                <ExclamationTriangleIcon className="w-6 h-6 mr-3"/>
                <div>
                    <p className="font-bold">Terjadi Kesalahan</p>
                    <p>{error}</p>
                </div>
            </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="flex flex-col">
              <ReportForm onSubmit={handleSubmitReport} isLoading={isLoading} user={user} />
              <AiSummary analysis={aiAnalysis} />
          </div>
          <div>
            <ReportList reports={reports} onUpdateStatus={handleUpdateStatus} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;