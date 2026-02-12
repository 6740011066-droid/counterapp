"use client";

import { useState } from "react";

export default function Home() {
  // เก็บแค่ค่าพื้นฐานที่ต้องกรอก
  const [bill, setBill] = useState<number>(0);
  const [tipPercent, setTipPercent] = useState<number>(15);

  // คำนวณสดๆ ตรงนี้เลย (Derived State)
  const tipTotal = (bill * tipPercent) / 100;
  const billTotal = bill + tipTotal;

  const tipOptions = [5, 10, 15, 20];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center p-6">
      <h1 className="text-4xl font-black text-blue-600 mb-8">เครื่องคิดเลขค่าทิป</h1>

      <div className="bg-white shadow-2xl rounded-3xl p-8 w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-10">
        
        {/* ฝั่งซ้าย: ส่วนกรอกข้อมูล */}
        <div className="space-y-6">
          <div>
            <label className="block text-xl font-bold mb-2 text-gray-700">ค่าอาหาร (Bill)</label>
            <input
              type="number"
              value={bill === 0 ? "" : bill}
              onChange={(e) => setBill(Number(e.target.value))}
              className="w-full p-4 text-2xl bg-blue-50 border-2 border-transparent focus:border-blue-500 rounded-xl outline-none transition"
              placeholder="0.00"
            />
          </div>

          <div>
            <label className="block text-xl font-bold mb-3 text-gray-700">เลือก % ทิป</label>
            <div className="grid grid-cols-2 gap-4">
              {tipOptions.map((num) => (
                <button
                  key={num}
                  onClick={() => setTipPercent(num)}
                  className={`py-4 text-xl font-bold rounded-xl transition ${
                    tipPercent === num 
                      ? "bg-blue-600 text-white shadow-lg" 
                      : "bg-blue-100 text-blue-600 hover:bg-blue-200"
                  }`}
                >
                  {num}%
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ฝั่งขวา: แสดงผลลัพธ์ */}
        <div className="bg-blue-900 rounded-2xl p-8 flex flex-col justify-center space-y-8 text-white">
          <div className="flex justify-between items-center">
            <span className="text-lg font-medium">ค่าทิป</span>
            <span className="text-4xl font-bold text-teal-400">฿{tipTotal.toFixed(2)}</span>
          </div>

          <div className="flex justify-between items-center border-t border-blue-800 pt-6">
            <span className="text-lg font-medium">ยอดรวมทั้งหมด</span>
            <span className="text-5xl font-black text-teal-400">฿{billTotal.toFixed(2)}</span>
          </div>
          
          <button 
            onClick={() => { setBill(0); setTipPercent(15); }}
            className="w-full bg-teal-400 hover:bg-teal-300 text-blue-900 font-bold py-3 rounded-lg transition-all"
          >
            ล้างข้อมูล
          </button>
        </div>

      </div>
    </div>
  );
}
