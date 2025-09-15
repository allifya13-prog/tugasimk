import React, { useState } from 'react';
import Spinner from './Spinner';
import { UserRole } from '../types';

interface LoginPageProps {
  onLoginSuccess: (user: { username: string; role: UserRole }) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>(UserRole.Mahasiswa);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username || !password) {
      setError('Username dan password tidak boleh kosong.');
      return;
    }

    setIsLoading(true);

    // Simulate API call for authentication
    setTimeout(() => {
      if (username === 'admin' && password === 'password123') {
        onLoginSuccess({ username, role });
      } else {
        setError('Username atau password salah.');
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-orange-50 flex flex-col justify-center items-center p-4">
        <div className="max-w-md w-full mx-auto">
            <div className="text-center mb-6">
                <h1 className="text-3xl font-bold text-gray-900">
                Lapor Fasilitas Kampus
                </h1>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
                <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Selamat Datang</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="role" className="block text-sm font-medium text-gray-700">
                            Peran Anda
                        </label>
                        <select 
                            id="role" 
                            value={role} 
                            onChange={(e) => setRole(e.target.value as UserRole)} 
                            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm rounded-md"
                        >
                            <option value={UserRole.Mahasiswa}>Mahasiswa</option>
                            <option value={UserRole.Dosen}>Dosen</option>
                            <option value={UserRole.Pegawai}>Pegawai</option>
                        </select>
                    </div>

                    <div>
                    <label htmlFor="username" className="block text-sm font-medium text-gray-700">
                        Username
                    </label>
                    <div className="mt-1">
                        <input
                        id="username"
                        name="username"
                        type="text"
                        autoComplete="username"
                        required
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
                        />
                    </div>
                    </div>

                    <div>
                    <label htmlFor="password"className="block text-sm font-medium text-gray-700">
                        Password
                    </label>
                    <div className="mt-1">
                        <input
                        id="password"
                        name="password"
                        type="password"
                        autoComplete="current-password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
                        />
                    </div>
                    </div>
                    
                    {error && <p className="text-red-500 text-sm text-center">{error}</p>}

                    <div>
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-orange-500 hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:bg-orange-300 disabled:cursor-not-allowed"
                    >
                        {isLoading ? <Spinner className="w-5 h-5 text-white" /> : 'Login'}
                    </button>
                    </div>
                </form>
                 <div className="mt-6 text-center text-sm text-gray-500">
                    <p>Gunakan <span className="font-mono bg-orange-100 text-orange-800 px-1 rounded">admin</span> / <span className="font-mono bg-orange-100 text-orange-800 px-1 rounded">password123</span> untuk login.</p>
                </div>
            </div>
        </div>
    </div>
  );
};

export default LoginPage;