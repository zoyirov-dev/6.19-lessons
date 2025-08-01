import React from "react";

const Home = () => {
  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="text-center">
        <h1 className="text-2xl font-medium mb-2">React CRUD</h1>
        <p className="text-gray-600 mb-6">Foydalanuvchilar va postlar bilan ishlash</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="card">
            <h3 className="font-medium mb-2">Foydalanuvchilar</h3>
            <p className="text-sm text-gray-600 mb-3">
              CRUD operatsiyalari
            </p>
            <ul className="text-xs text-gray-500 space-y-1">
              <li>• Qo'shish</li>
              <li>• Tahrirlash</li>
              <li>• O'chirish</li>
            </ul>
          </div>
          
          <div className="card">
            <h3 className="font-medium mb-2">Postlar</h3>
            <p className="text-sm text-gray-600 mb-3">
              Postlar boshqaruvi
            </p>
            <ul className="text-xs text-gray-500 space-y-1">
              <li>• Qo'shish</li>
              <li>• O'chirish</li>
              <li>• Ko'rish</li>
            </ul>
          </div>

          <div className="card">
            <h3 className="font-medium mb-2">Form misoli</h3>
            <p className="text-sm text-gray-600 mb-3">
              Input turlari
            </p>
            <ul className="text-xs text-gray-500 space-y-1">
              <li>• Radio</li>
              <li>• Checkbox</li>
              <li>• Select</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home; 