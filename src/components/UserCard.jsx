import React from "react";

const UserCard = ({ user, onEdit, onDelete }) => {
  return (
    <div className="card">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="font-medium">
            {user.fname} {user.lname}
          </h3>
          <p className="text-sm text-gray-600">
            {user.age} yosh, {user.gender === 'male' ? 'Erkak' : 'Ayol'}
          </p>
        </div>
        {user.isActive && (
          <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
            Faol
          </span>
        )}
      </div>
      
      <div className="flex gap-2">
        <button
          onClick={() => onEdit(user)}
          className="btn btn-primary flex-1"
        >
          Tahrirlash
        </button>
        <button
          onClick={() => onDelete(user.id)}
          className="btn btn-danger flex-1"
        >
          O'chirish
        </button>
      </div>
    </div>
  );
};

export default UserCard; 