import { useState, useEffect } from "react";    


function UserForm({ setUsers}) {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    state: "",
    gender: "",
    address: ""
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [stateList, setStateList] = useState([]);


  useEffect(() => {
  fetch("http://localhost:3001/states")
    .then(res => res.json())
    .then(data => setStateList(data))
    .catch(error => console.log("Error fetching states:", error));
}, []);

  

  // Handle input change
  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  // Validation function
  function validate() {
    let newErrors = {};

    if (!/^[A-Za-z ]+$/.test(formData.name.trim())) {
      newErrors.name = "Name must contain only alphabets";
    }

    if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!/^[6-9][0-9]{9}$/.test(formData.phone)) {
        newErrors.phone = "Phone must start with 6,7,8,9 and be 10 digits";
    }

    if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (formData.state === "") {
      newErrors.state = "Please select state";
    }

    if (formData.gender === "") {
      newErrors.gender = "Please select gender";
    }

    if (formData.address.trim() === "") {
      newErrors.address = "Address is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  // Submit (Save + Validate + Update Table)
  function submitUser() {

    if (!validate()) return;

    fetch("http://localhost:3001/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    })
      .then(res => res.json())
      .then(newUser => {

        setUsers(prev => [...prev, newUser]);
        // setShowTable(true); // NEW PROP PASS TO TABLE

        // Reset form
        setFormData({
          name: "",
          email: "",
          phone: "",
          password: "",
          state: "",
          gender: "",
          address: ""
        });
        setErrors({});
      });
  }

  return (
  <div
    style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "80vh"
    }}
  >
    <div
      style={{
        border: "1px solid #ddd",
        padding: "25px",
        borderRadius: "10px",
        width: "350px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        backgroundColor: "#ffffff"
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        User Registration
      </h2>

      <input
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
        style={{ width: "100%", padding: "8px" }}
      />
      <div style={{ color: "red", fontSize: "13px" }}>{errors.name}</div>

      <br />

      <input
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        style={{ width: "100%", padding: "8px" }}
      />
      <div style={{ color: "red", fontSize: "13px" }}>{errors.email}</div>

      <br />

      <input
        name="phone"
        placeholder="Phone"
        value={formData.phone}
        onChange={handleChange}
        style={{ width: "100%", padding: "8px" }}
      />
      <div style={{ color: "red", fontSize: "13px" }}>{errors.phone}</div>

      <br />

      {/* Password with toggle */}
      <div style={{ display: "flex", alignItems: "center" }}>
        <input
          type={showPassword ? "text" : "password"}
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          style={{ flex: 1, padding: "8px" }}
        />

        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          style={{
            marginLeft: "5px",
            padding: "6px 10px",
            cursor: "pointer"
          }}
        >
          {showPassword ? "🙈" : "👁"}
        </button>
      </div>
      <div style={{ color: "red", fontSize: "13px" }}>
        {errors.password}
      </div>

      <br />

      <select
            name="state"
            value={formData.state}
            onChange={handleChange}
            style={{ width: "100%", padding: "8px" }}
      >
      <option value="">Select State</option>

      {stateList.map(state => (
          <option key={state.id} value={state.name}>
            {state.name}
          </option>
      ))}
    </select>

      <div style={{ color: "red", fontSize: "13px" }}>
        {errors.state}
      </div>

      <br />

      <div>
        <label>
          <input
            type="radio"
            name="gender"
            value="Male"
            checked={formData.gender === "Male"}
            onChange={handleChange}
          />
          Male
        </label>

        <label style={{ marginLeft: "15px" }}>
          <input
            type="radio"
            name="gender"
            value="Female"
            checked={formData.gender === "Female"}
            onChange={handleChange}
          />
          Female
        </label>
      </div>

      <div style={{ color: "red", fontSize: "13px" }}>
        {errors.gender}
      </div>

      <br />

      <input
        name="address"
        placeholder="Address"
        value={formData.address}
        onChange={handleChange}
        style={{ width: "100%", padding: "8px" }}
      />
      <div style={{ color: "red", fontSize: "13px" }}>
        {errors.address}
      </div>

      <br />

      <button
        onClick={submitUser}
        style={{
          width: "100%",
          padding: "10px",
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        Submit
      </button>
    </div>
  </div>
);
}

export default UserForm;
