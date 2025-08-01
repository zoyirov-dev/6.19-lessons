import React, { useState } from "react";
import { useGetValues } from "../hooks/useGetValues";

const initialState = {
  username: "",
  password: "",
  address: "",
};

const LoginWrapper = () => {
  const { handleChange, formData, setFormData } = useGetValues(initialState);
  //   const [formData, setFormData] = useState(initialState);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);

    setFormData(initialState);
  };

  //   const handleChange = (event) => {
  //     const {value, name} = event.target
  //     setFormData((prev) => ({...prev, [name]: value}))
  //   }

  return (
    <div>
      <form onSubmit={handleSubmit} action="">
        <input
          name="username"
          value={formData.username}
          onChange={handleChange}
          className="border"
          type="text"
        />
        <input
          name="password"
          autoComplete="off"
          value={formData.password}
          onChange={handleChange}
          className="border"
          type="password"
        />
        <input
          name="address"
          value={formData.address}
          onChange={handleChange}
          type="text"
        />

        <button type="submit" className="border">
          submit
        </button>
        <button
          onClick={() => alert("click me")}
          type="button"
          className="border"
        >
          cancel
        </button>
      </form>
    </div>
  );
};

export default LoginWrapper;
