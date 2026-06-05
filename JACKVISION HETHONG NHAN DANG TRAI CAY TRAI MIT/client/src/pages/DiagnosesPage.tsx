import React, { useEffect, useState } from 'react';
import { getDiagnosesApi } from '../services';
import { Diagnosis } from '../types';
import { format } from 'date-fns';

export default function DiagnosesPage() {
  const [diagnoses, setDiagnoses] = useState<Diagnosis[]>([]);

  useEffect(() => {
    getDiagnosesApi().then(setDiagnoses).catch(console.error);
  }, []);

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Lịch sử Chẩn đoán AI</h2>
      </div>

      <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-secondary/50 text-muted-foreground uppercase">
              <tr>
                <th className="px-6 py-4 font-medium">Hình ảnh</th>
                <th className="px-6 py-4 font-medium">Loại phân tích</th>
                <th className="px-6 py-4 font-medium">Kết quả AI</th>
                <th className="px-6 py-4 font-medium">Thời gian</th>
                <th className="px-6 py-4 font-medium">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {diagnoses.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-muted-foreground">
                    Chưa có dữ liệu chẩn đoán
                  </td>
                </tr>
              ) : diagnoses.map((d) => (
                <tr key={d.diagnosis_id} className="hover:bg-secondary/30 transition-colors">
                  <td className="px-6 py-4">
                    <img src={d.image_url} alt="Crop" className="w-16 h-16 object-cover rounded-md border border-border bg-black/5" />
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${d.diagnosis_type === 'DISEASE' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'}`}>
                      {d.diagnosis_type === 'DISEASE' ? 'Bệnh hại' : 'Độ chín'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-semibold">{d.result_label}</p>
                    <p className="text-xs text-muted-foreground">Độ tin cậy: {(d.confidence * 100).toFixed(1)}%</p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-muted-foreground">
                    {format(new Date(d.created_at), 'HH:mm - dd/MM/yyyy')}
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-primary hover:underline font-medium text-sm">Xem chi tiết</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
