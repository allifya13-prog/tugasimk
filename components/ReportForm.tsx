

import React, { useState } from 'react';
import { CATEGORIES, URGENCIES } from '../constants';
import { Report, Category, Urgency, UserRole } from '../types';
import Spinner from './Spinner';

interface ReportFormProps {
  onSubmit: (report: Omit<Report, 'id' | 'timestamp' | 'status' | 'reporterName' | 'reporterRole' | 'history'>) => void;
  isLoading: boolean;
  user: { username: string; role: UserRole };
}

const ReportForm: React.FC<ReportFormProps> = ({ onSubmit, isLoading, user }) => {
  const [reporterId, setReporterId] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState<Category>(Category.Plumbing);
  const [description, setDescription] = useState('');
  const [urgency, setUrgency] = useState<Urgency>(Urgency.Medium);
  const [photo, setPhoto] = useState<string | undefined>();
  const [photoMimeType, setPhotoMimeType] = useState<string | undefined>();
  const [photoPreview, setPhotoPreview] = useState<string | undefined>();
  const [error, setError] = useState<string>('');

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) { // 2MB limit
          setError("Ukuran file tidak boleh melebihi 2MB.");
          return;
      }
      setError('');
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        setPhoto(base64String);
        setPhotoMimeType(file.type);
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reporterId || !location || !description) {
      setError('NIP/NIM, Lokasi, dan Deskripsi tidak boleh kosong.');
      return;
    }
    setError('');
    onSubmit({
      reporterId,
      location,
      category,
      description,
      urgency,
      photo,
      photoMimeType
    });
    // Reset form fields after submission
    setReporterId('');
    setLocation('');
    setCategory(Category.Plumbing);
    setDescription('');
    setUrgency(Urgency.Medium);
    setPhoto(undefined);
    setPhotoMimeType(undefined);
    setPhotoPreview(undefined);
    const fileInput = document.getElementById('photo-upload') as HTMLInputElement;
    if(fileInput) fileInput.value = '';
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg h-full">
      <h2 className="text-xl font-bold mb-4 text-gray-800">Buat Laporan Baru</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="reporterName" className="block text-sm font-medium text-gray-700">Nama Pelapor</label>
          <input type="text" id="reporterName" value={user.username} disabled className="mt-1 block w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md shadow-sm sm:text-sm cursor-not-allowed text-gray-500" />
        </div>
        <div>
          <label htmlFor="reporterId" className="block text-sm font-medium text-gray-700">
            NIP / NIM / ID Pegawai Lainnya
          </label>
          <input 
            type="text" 
            id="reporterId" 
            value={reporterId} 
            onChange={(e) => setReporterId(e.target.value)} 
            className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm text-gray-900 placeholder-gray-500" 
            placeholder="Masukkan NIP / NIM / ID Anda"
            required
          />
        </div>
        <div>
          <label htmlFor="location" className="block text-sm font-medium text-gray-700">Lokasi/Gedung</label>
          <input type="text" id="location" value={location} onChange={(e) => setLocation(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm text-gray-900 placeholder-gray-500" placeholder="Contoh: Perpustakaan Lt. 2, Toilet Pria" />
        </div>
        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-700">Kategori Masalah</label>
          <select id="category" value={category} onChange={(e) => setCategory(e.target.value as Category)} className="mt-1 block w-full pl-3 pr-10 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm text-gray-900">
            {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>
         <div>
          <label htmlFor="urgency" className="block text-sm font-medium text-gray-700">Tingkat Urgensi</label>
          <select id="urgency" value={urgency} onChange={(e) => setUrgency(e.target.value as Urgency)} className="mt-1 block w-full pl-3 pr-10 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm text-gray-900">
            {URGENCIES.map(urg => <option key={urg} value={urg}>{urg}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700">Deskripsi Masalah</label>
          <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} rows={4} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm text-gray-900 placeholder-gray-500" placeholder="Jelaskan masalah secara detail..."></textarea>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Foto (Opsional, maks 2MB)</label>
          <input type="file" id="photo-upload" accept="image/png, image/jpeg, image/webp" onChange={handlePhotoChange} className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-orange-50 file:text-orange-700 hover:file:bg-orange-100"/>
           {photoPreview && <img src={photoPreview} alt="Preview" className="mt-2 rounded-lg max-h-40" />}
        </div>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button type="submit" disabled={isLoading} className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-orange-500 hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:bg-orange-300 disabled:cursor-not-allowed">
          {isLoading ? <Spinner className="w-5 h-5 text-white" /> : 'Kirim Laporan'}
        </button>
      </form>
    </div>
  );
};

export default ReportForm;