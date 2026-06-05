import React, { useEffect, useState } from 'react';
import { getDashboardStatsApi } from '../services';
import { DashboardStats } from '../types';
import { Trees, Activity, HeartPulse } from 'lucide-react';

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    getDashboardStatsApi().then(setStats).catch(console.error);
  }, []);

  if (!stats) return <div className="p-8 text-center">Đang tải...</div>;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card rounded-xl p-6 border border-border shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
            <Trees className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Tổng số vườn</p>
            <p className="text-2xl font-bold">{stats.totalGardens}</p>
          </div>
        </div>

        <div className="bg-card rounded-xl p-6 border border-border shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-amber-600">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Lượt chẩn đoán AI</p>
            <p className="text-2xl font-bold">{stats.totalDiagnoses}</p>
          </div>
        </div>

        <div className="bg-card rounded-xl p-6 border border-border shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
            <HeartPulse className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Sức khỏe vườn (Trung bình)</p>
            <p className="text-2xl font-bold">{stats.healthScore}%</p>
          </div>
        </div>
      </div>

      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="p-6 border-b border-border">
          <h3 className="text-lg font-semibold">Tình trạng sâu bệnh gần đây</h3>
        </div>
        <div className="p-6">
          <p className="text-muted-foreground">Chưa có dữ liệu thống kê đủ để hiển thị biểu đồ. Vui lòng thực hiện quét camera thêm.</p>
        </div>
      </div>
    </div>
  );
}
