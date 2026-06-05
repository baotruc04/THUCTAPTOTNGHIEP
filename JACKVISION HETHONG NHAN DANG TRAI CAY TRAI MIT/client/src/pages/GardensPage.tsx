import React, { useEffect, useState } from 'react';
import { getGardensApi, createGardenApi, updateGardenApi } from '../services';
import { Garden } from '../types';
import { MapPin, Maximize, TreePine, X, Edit, User, Activity } from 'lucide-react';
import { Button } from '../components/ui/button';
import { useAuth } from '../contexts/AuthContext';

export default function GardensPage() {
  const { user } = useAuth();
  const [gardens, setGardens] = useState<any[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({ name: '', location: '', area_sqm: '', num_trees: '', status: 'ACTIVE' });

  const loadGardens = () => getGardensApi().then(setGardens).catch(console.error);

  useEffect(() => {
    loadGardens();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return alert('Vui lòng nhập tên vườn');
    try {
      const data = {
        name: formData.name,
        location: formData.location,
        area_sqm: Number(formData.area_sqm) || 0,
        num_trees: Number(formData.num_trees) || 0,
        status: formData.status
      };

      if (editingId) {
        await updateGardenApi(editingId, data);
      } else {
        await createGardenApi(data);
      }
      
      setIsAdding(false);
      setEditingId(null);
      setFormData({ name: '', location: '', area_sqm: '', num_trees: '', status: 'ACTIVE' });
      loadGardens();
    } catch (err: any) {
      alert(err.message || 'Lỗi lưu vườn');
    }
  };

  const handleEdit = (g: any) => {
    setEditingId(g.garden_id);
    setFormData({
      name: g.name,
      location: g.location || '',
      area_sqm: g.area_sqm ? String(g.area_sqm) : '',
      num_trees: g.num_trees ? String(g.num_trees) : '',
      status: g.status || 'ACTIVE'
    });
    setIsAdding(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Danh sách Vườn</h2>
        {!isAdding && <Button onClick={() => { setIsAdding(true); setEditingId(null); setFormData({ name: '', location: '', area_sqm: '', num_trees: '', status: 'ACTIVE' }); }}>+ Thêm vườn mới</Button>}
      </div>

      {isAdding && (
        <div className="bg-card border border-primary/20 rounded-xl p-6 mb-6 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-primary">{editingId ? 'Sửa thông tin vườn' : 'Tạo vườn mới'}</h3>
            <button onClick={() => { setIsAdding(false); setEditingId(null); }} className="text-muted-foreground hover:text-foreground"><X className="w-5 h-5"/></button>
          </div>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Tên vườn (*)</label>
              <input value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full border rounded p-2" placeholder="VD: Vườn Mít B" required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Vị trí</label>
              <input value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="w-full border rounded p-2" placeholder="VD: Cai Lậy, Tiền Giang" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Diện tích (m²)</label>
              <input type="number" value={formData.area_sqm} onChange={e => setFormData({...formData, area_sqm: e.target.value})} className="w-full border rounded p-2" placeholder="VD: 2000" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Số lượng gốc mít</label>
              <input type="number" value={formData.num_trees} onChange={e => setFormData({...formData, num_trees: e.target.value})} className="w-full border rounded p-2" placeholder="VD: 100" />
            </div>
            <div className="col-span-full md:col-span-1">
              <label className="block text-sm font-medium mb-1">Trạng thái sức khoẻ</label>
              <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} className="w-full border rounded p-2">
                <option value="ACTIVE">Đang hoạt động</option>
                <option value="INACTIVE">Ngừng hoạt động</option>
              </select>
            </div>
            <div className="col-span-full flex justify-end mt-2">
              <Button type="submit">{editingId ? 'Cập nhật Vườn' : 'Lưu Vườn Mới'}</Button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {gardens.map(g => (
          <div key={g.garden_id} className="bg-card border border-border rounded-xl shadow-sm overflow-hidden group hover:shadow-md transition-shadow relative">
            <div className="h-32 bg-green-100 flex items-center justify-center relative">
              <TreePine className="w-16 h-16 text-green-300 group-hover:scale-110 transition-transform" />
              {g.owner_name && (
                <div className="absolute top-2 left-2 bg-white/80 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-semibold text-green-800 flex items-center gap-1 shadow-sm">
                  <User className="w-3 h-3" /> {g.owner_name}
                </div>
              )}
              <div className={`absolute top-2 right-2 px-2 py-1 rounded-md text-xs font-semibold flex items-center gap-1 shadow-sm ${g.status === 'INACTIVE' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                <Activity className="w-3 h-3" /> {g.status === 'INACTIVE' ? 'Ngừng hoạt động' : 'Đang hoạt động'}
              </div>
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold mb-2">{g.name}</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p className="flex items-center gap-2"><MapPin className="w-4 h-4" /> {g.location || 'Chưa cập nhật'}</p>
                <p className="flex items-center gap-2"><Maximize className="w-4 h-4" /> {g.area_sqm || 0} m²</p>
                <p className="flex items-center gap-2"><TreePine className="w-4 h-4" /> {g.num_trees || 0} gốc mít</p>
              </div>
              <div className="mt-4 pt-4 border-t border-border flex justify-end gap-2">
                {(user?.role === 'ADMIN' || user?.user_id === g.user_id) && (
                  <Button variant="outline" size="sm" onClick={() => handleEdit(g)} className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 border-blue-200">
                    <Edit className="w-3 h-3 mr-1" /> Sửa
                  </Button>
                )}
                <Button variant="outline" size="sm" onClick={() => alert(`Chi tiết vườn:\nTên: ${g.name}\nVị trí: ${g.location}\nDiện tích: ${g.area_sqm} m²\nSố gốc mít: ${g.num_trees}\nTrạng thái sức khỏe: ${g.status === 'INACTIVE' ? 'Ngừng hoạt động' : 'Đang hoạt động'}`)}>Chi tiết</Button>
              </div>
            </div>
          </div>
        ))}

        {gardens.length === 0 && (
          <div className="col-span-full p-8 text-center text-muted-foreground bg-card border border-border rounded-xl">
            Chưa có vườn nào được tạo.
          </div>
        )}
      </div>
    </div>
  );
}
