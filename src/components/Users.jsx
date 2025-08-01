import React, { useState, useEffect } from "react";
import { api } from "../api";
import { useGetValues } from "../hooks/useGetValues";
import UserCard from "./UserCard";

const initialState = {
  fname: "",
  lname: "",
  age: "",
  gender: "male",
  isActive: false
};

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const { formData, handleChange, setFormData } = useGetValues(initialState);

  const fetchUsers = async () => {
    try {
      const response = await api.get("users");
      setUsers(response.data);
    } catch (error) {
      console.error("Xatolik:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`users/${editingId}`, {
          ...formData,
          age: Number(formData.age)
        });
        setEditingId(null);
      } else {
        await api.post("users", {
          ...formData,
          age: Number(formData.age)
        });
      }
      setFormData(initialState);
      fetchUsers();
    } catch (error) {
      console.error("Xatolik:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`users/${id}`);
      fetchUsers();
    } catch (error) {
      console.error("Xatolik:", error);
    }
  };

  const handleEdit = (user) => {
    setEditingId(user.id);
    setFormData({
      fname: user.fname,
      lname: user.lname,
      age: user.age.toString(),
      gender: user.gender,
      isActive: user.isActive || false
    });
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData(initialState);
  };

  if (loading) {
    return <div className="text-center p-4">Yuklanmoqda...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h2 className="text-xl font-medium mb-4">
        {editingId ? "Tahrirlash" : "Yangi foydalanuvchi"}
      </h2>
      
      <form onSubmit={handleSubmit} className="card mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1">Ism</label>
            <input
              type="text"
              name="fname"
              value={formData.fname}
              onChange={handleChange}
              className="input"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm mb-1">Familiya</label>
            <input
              type="text"
              name="lname"
              value={formData.lname}
              onChange={handleChange}
              className="input"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm mb-1">Yoshi</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              className="input"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm mb-1">Jinsi</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="input"
            >
              <option value="male">Erkak</option>
              <option value="female">Ayol</option>
            </select>
          </div>
        </div>
        
        <div className="mt-4">
          <label className="flex items-center">
            <input
              type="checkbox"
              name="isActive"
              checked={formData.isActive}
              onChange={(e) => setFormData(prev => ({ ...prev, isActive: e.target.checked }))}
              className="mr-2"
            />
            <span className="text-sm">Faol</span>
          </label>
        </div>
        
        <div className="mt-4 flex gap-2">
          <button type="submit" className="btn btn-primary">
            {editingId ? "Yangilash" : "Qo'shish"}
          </button>
          {editingId && (
            <button type="button" onClick={handleCancel} className="btn">
              Bekor
            </button>
          )}
        </div>
      </form>

      <div className="card">
        <h3 className="text-lg font-medium mb-4">
          Foydalanuvchilar ({users.length})
        </h3>
        {users.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            Foydalanuvchilar yo'q
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {users.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Users; 