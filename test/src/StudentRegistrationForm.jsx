import React, { useState } from "react";

const StudentRegistrationForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const validate = () => {
    const tempErrors = {};

    if (!formData.name.trim()) tempErrors.name = "Name is required";

    if (!formData.email.trim()) tempErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      tempErrors.email = "Enter a valid email";

    if (!formData.age) tempErrors.age = "Age is required";
    else if (isNaN(formData.age)) tempErrors.age = "Age must be a number";
    else if (Number(formData.age) <= 5)
      tempErrors.age = "Age must be greater than 5";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSuccess("Student registered successfully!");
      setErrors({});
      console.log("Submitted Data:", formData);
      setFormData({ name: "", email: "", age: "" });
    } else {
      setSuccess("");
    }
  };

  return (
    <div style={styles.container}>
      <h2>Student Registration Form</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        {/* Name */}
        <div style={styles.field}>
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
          />
          {errors.name && <p style={styles.error}>{errors.name}</p>}
        </div>

        {/* Email */}
        <div style={styles.field}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="text"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />
          {errors.email && <p style={styles.error}>{errors.email}</p>}
        </div>

        {/* Age */}
        <div style={styles.field}>
          <label htmlFor="age">Age</label>
          <input
            id="age"
            type="number"
            value={formData.age}
            onChange={(e) => setFormData({ ...formData, age: e.target.value })}
          />
          {errors.age && <p style={styles.error}>{errors.age}</p>}
        </div>

        <button type="submit" style={styles.button}>
          Submit
        </button>
      </form>

      {success && <p style={styles.success}>{success}</p>}
    </div>
  );
};

export default StudentRegistrationForm;

// ...styles remain the same


const styles = {
  container: {
    width: "450px",
    margin: "40px auto",
    padding: "30px",
    borderRadius: "12px",
    background: "#ffffff",
    boxShadow: "0 4px 20px rgba(0,0,0,0.12)",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    fontFamily: "Inter, sans-serif",
  },

  title: {
    textAlign: "center",
    fontSize: "24px",
    fontWeight: "600",
    color: "#333",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },

  field: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },

  label: {
    fontSize: "14px",
    color: "#444",
    fontWeight: 500,
  },

  input: {
    padding: "10px 14px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    outline: "none",
    fontSize: "15px",
    transition: "0.2s",
  },

  inputFocus: {
    border: "1px solid #4f46e5",
    boxShadow: "0 0 4px rgba(79,70,229,0.3)",
  },

  button: {
    background: "#4f46e5",
    color: "white",
    padding: "12px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "500",
    transition: "0.2s",
  },

  buttonHover: {
    background: "#4338ca",
  },

  error: {
    color: "red",
    fontSize: "13px",
    marginTop: "4px",
  },

  success: {
    color: "green",
    fontSize: "16px",
    textAlign: "center",
    marginTop: "10px",
    fontWeight: 600,
  },
};
