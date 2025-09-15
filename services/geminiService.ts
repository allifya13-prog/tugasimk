import { GoogleGenAI, Type } from "@google/genai";
import { AiAnalysis, Report } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        summary: {
            type: Type.STRING,
            description: "Ringkasan singkat masalah dalam satu kalimat dalam Bahasa Indonesia."
        },
        suggestedPriority: {
            type: Type.STRING,
            enum: ['Rendah', 'Sedang', 'Tinggi', 'Kritis'],
            description: "Prioritas yang disarankan berdasarkan deskripsi dan urgensi. Pilih salah satu dari: Rendah, Sedang, Tinggi, Kritis."
        },
        confirmationMessage: {
            type: Type.STRING,
            description: "Pesan konfirmasi yang ramah untuk pengguna dalam Bahasa Indonesia, memberitahu bahwa laporan telah diterima dan akan ditindaklanjuti."
        }
    },
    required: ["summary", "suggestedPriority", "confirmationMessage"]
};

// FIX: Changed Omit to exclude 'status' and 'history' as it is not part of the data sent for analysis.
export const analyzeReport = async (report: Omit<Report, 'id' | 'timestamp' | 'status' | 'history'>): Promise<AiAnalysis> => {
    const prompt = `
    Analisis laporan masalah fasilitas kampus berikut dan berikan output dalam format JSON.
    
    Detail Laporan:
    - Pelapor: ${report.reporterName}
    - ID Pelapor (NIP/NIM/dll): ${report.reporterId}
    - Peran Pelapor: ${report.reporterRole}
    - Lokasi: ${report.location}
    - Kategori: ${report.category}
    - Urgensi yang dilaporkan pengguna: ${report.urgency}
    - Deskripsi: ${report.description}

    Tugas Anda:
    1.  Buat ringkasan singkat dari deskripsi masalah (maksimal 20 kata).
    2.  Tentukan tingkat prioritas yang disarankan (Rendah, Sedang, Tinggi, atau Kritis) berdasarkan urgensi, deskripsi, dan peran pelapor. Misalnya, masalah di ruang kelas yang dilaporkan oleh dosen mungkin lebih mendesak. Masalah yang berkaitan dengan keamanan atau kebocoran air besar harus menjadi prioritas Tinggi atau Kritis.
    3.  Tulis pesan konfirmasi yang sopan untuk pengguna.

    Pastikan output Anda hanya berupa JSON yang valid sesuai dengan skema yang diberikan.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
            }
        });

        const jsonText = response.text.trim();
        const analysisResult = JSON.parse(jsonText);
        
        // Validate the structure
        if (analysisResult.summary && analysisResult.suggestedPriority && analysisResult.confirmationMessage) {
            return analysisResult as AiAnalysis;
        } else {
            throw new Error("Invalid JSON structure from AI response.");
        }

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Gagal menganalisis laporan. Silakan coba lagi.");
    }
};