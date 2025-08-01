import React, { useState } from "react";
import { useGetValues } from "../hooks/useGetValues";

const initialState = {
  name: "",
  email: "",
  age: "",
  gender: "male",
  interests: [],
  education: "bachelor",
  newsletter: false,
  terms: false
};

const FormExample = () => {
  const { formData, handleChange, setFormData } = useGetValues(initialState);
  const [submitted, setSubmitted] = useState(false);

  const interests = [
    { id: "sports", label: "Sport" },
    { id: "music", label: "Musiqa" },
    { id: "reading", label: "Kitob o'qish" },
    { id: "traveling", label: "Sayohat" },
    { id: "cooking", label: "Oshpazlik" }
  ];

  const handleInterestChange = (interestId) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interestId)
        ? prev.interests.filter(id => id !== interestId)
        : [...prev.interests, interestId]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    console.log("Form ma'lumotlari:", formData);
  };

  const handleReset = () => {
    setFormData(initialState);
    setSubmitted(false);
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h2 className="text-xl font-medium mb-4">Form misoli</h2>

      {submitted ? (
        <div className="card bg-green-50 border-green-200">
          <h3 className="font-medium mb-3">Yuborildi!</h3>
          <div className="space-y-1 text-sm">
            <p><strong>Ism:</strong> {formData.name}</p>
            <p><strong>Email:</strong> {formData.email}</p>
            <p><strong>Yoshi:</strong> {formData.age}</p>
            <p><strong>Jinsi:</strong> {formData.gender === 'male' ? 'Erkak' : 'Ayol'}</p>
            <p><strong>Ma'lumoti:</strong> {formData.education}</p>
            <p><strong>Qiziqishlar:</strong> {formData.interests.join(', ') || 'Yo\'q'}</p>
            <p><strong>Yangiliklar:</strong> {formData.newsletter ? 'Ha' : 'Yo\'q'}</p>
            <p><strong>Shartlar:</strong> {formData.terms ? 'Qabul qilindi' : 'Qabul qilinmadi'}</p>
          </div>
          <button onClick={handleReset} className="btn btn-primary mt-3">
            Yangi form
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="card space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">Ism *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="input"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm mb-1">Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="input"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">Yoshi</label>
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                className="input"
              />
            </div>
            
            <div>
              <label className="block text-sm mb-1">Ma'lumoti</label>
              <select
                name="education"
                value={formData.education}
                onChange={handleChange}
                className="input"
              >
                <option value="school">O'rta maktab</option>
                <option value="college">Kollej</option>
                <option value="bachelor">Bakalavr</option>
                <option value="master">Magistr</option>
                <option value="phd">PhD</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm mb-2">Jinsi</label>
            <div className="space-y-1">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="gender"
                  value="male"
                  checked={formData.gender === "male"}
                  onChange={handleChange}
                  className="mr-2"
                />
                <span className="text-sm">Erkak</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="gender"
                  value="female"
                  checked={formData.gender === "female"}
                  onChange={handleChange}
                  className="mr-2"
                />
                <span className="text-sm">Ayol</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm mb-2">Qiziqishlar</label>
            <div className="grid grid-cols-2 gap-1">
              {interests.map((interest) => (
                <label key={interest.id} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.interests.includes(interest.id)}
                    onChange={() => handleInterestChange(interest.id)}
                    className="mr-2"
                  />
                  <span className="text-sm">{interest.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="checkbox"
                name="newsletter"
                checked={formData.newsletter}
                onChange={(e) => setFormData(prev => ({ ...prev, newsletter: e.target.checked }))}
                className="mr-2"
              />
              <span className="text-sm">Yangiliklar olishni xohlayman</span>
            </label>
            
            <label className="flex items-center">
              <input
                type="checkbox"
                name="terms"
                checked={formData.terms}
                onChange={(e) => setFormData(prev => ({ ...prev, terms: e.target.checked }))}
                className="mr-2"
                required
              />
              <span className="text-sm">Shartlarni qabul qilaman *</span>
            </label>
          </div>

          <div className="flex gap-2">
            <button type="submit" className="btn btn-primary">
              Yuborish
            </button>
            <button type="button" onClick={handleReset} className="btn">
              Tozalash
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default FormExample; 