import React, { useState, useEffect } from 'react';

// DÁN LINK GOOGLE APPS SCRIPT CỦA THẦY/CÔ VÀO GIỮA 2 DẤU NGOẶC KÉP Ở DƯỚI ĐÂY:
const API_URL = "https://script.google.com/macros/s/AKfycbzzpg3br565AghZ5MAFZfjQqv8_EcBs-i4OmueB0GKynNgOHnUjHuHqDyQFjzMAlWVv6A/exec";

export default function App() {
  const [danhSach, setDanhSach] = useState<any[]>([]);
  const [xaPhuongList, setXaPhuongList] = useState<string[]>([]);
  const [truongList, setTruongList] = useState<any[]>([]);

  const [xa, setXa] = useState('');
  const [truong, setTruong] = useState<any>(null);
  const [form, setForm] = useState({ hoTen: '', tienSi: false, thacSi: false, daiHoc: false, caoDang: false, khac: false, kiemNhiem: false, ghiChu: '' });
  const [status, setStatus] = useState('');

  useEffect(() => {
    fetch(API_URL).then(r => r.json()).then(res => {
      setDanhSach(res.data);
      setXaPhuongList(Array.from(new Set(res.data.map((item: any) => item.xaPhuong))));
    });
  }, []);

  const handleXa = (e: any) => {
    setXa(e.target.value); setTruong(null);
    setTruongList(danhSach.filter(t => t.xaPhuong === e.target.value));
  };

  const handleGui = (e: any) => {
    e.preventDefault();
    setStatus('Đang xử lý...');
    fetch(API_URL, {
      method: 'POST', mode: 'no-cors',
      body: JSON.stringify({ xaPhuong: xa, tenTruong: truong.tenTruong, capBaoCao: truong.capBaoCao, ...form })
    }).then(() => {
      setStatus('Lưu thành công!');
      setForm({ hoTen: '', tienSi: false, thacSi: false, daiHoc: false, caoDang: false, khac: false, kiemNhiem: false, ghiChu: '' });
      setTimeout(() => setStatus(''), 3000);
    });
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white rounded-xl shadow border">
      <h1 className="text-2xl font-bold text-center text-blue-800 mb-2">BÁO CÁO CHẤT LƯỢNG GIÁO VIÊN GDTC</h1>
      <p className="text-center font-bold text-gray-500 mb-6">NĂM HÀNH CHÍNH 2026</p>

      <form onSubmit={handleGui} className="space-y-4">
        <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded">
          <select value={xa} onChange={handleXa} className="p-2 border rounded" required>
            <option value="">- Chọn đơn vị xã/phường -</option>
            {xaPhuongList.map(x => <option key={x} value={x}>{x}</option>)}
          </select>
          <select onChange={e => setTruong(truongList.find(t => t.tenTruong === e.target.value))} className="p-2 border rounded" required>
            <option value="">- Chọn tên trường -</option>
            {truongList.map(t => <option key={t.tenTruong} value={t.tenTruong}>{t.tenTruong} ({t.capBaoCao})</option>)}
          </select>
        </div>

        <div className="border p-4 rounded">
          <h2 className="font-bold mb-3 text-blue-700">Phụ lục 1</h2>
          <input type="text" placeholder="Họ và tên giáo viên" value={form.hoTen} onChange={e => setForm({...form, hoTen: e.target.value})} className="w-full p-2 border rounded mb-3" required/>
          <input type="text" placeholder="Ghi chú (Thừa, thiếu...)" value={form.ghiChu} onChange={e => setForm({...form, ghiChu: e.target.value})} className="w-full p-2 border rounded mb-3"/>

          <div className="flex flex-wrap gap-4 text-sm font-semibold">
            {['tienSi', 'thacSi', 'daiHoc', 'caoDang', 'khac'].map(key => (
              <label key={key} className="flex items-center space-x-1"><input type="checkbox" checked={(form as any)[key]} onChange={e => setForm({...form, [key]: e.target.checked})}/> <span className="capitalize">{key.replace(/([A-Z])/g, ' $1')}</span></label>
            ))}
            <label className="flex items-center space-x-1 text-red-600 ml-4"><input type="checkbox" checked={form.kiemNhiem} onChange={e => setForm({...form, kiemNhiem: e.target.checked})}/> <span>Kiêm nhiệm</span></label>
          </div>
        </div>

        <button type="submit" className="w-full bg-blue-700 text-white font-bold p-3 rounded">Nộp Dữ Liệu</button>
        {status && <p className="text-center font-bold text-green-600">{status}</p>}
      </form>
    </div>
  );
}
