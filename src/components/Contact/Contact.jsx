import { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    role: "",
    image: "",
    gender: "",
  });

  const [allUsers, setAllUsers] = useState([]);

  const colors = [
    "#FFF1F2",
    "#F1F8E9",
    "#E3F2FD",
    "#FFFDE7",
    "#F3E5F5",
    "#E0F7FA",
    "#EDE7F6",
    "#E8F5E9",
    "#FCE4EC",
    "#FFF3E0",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const submitHandler = (e) => {
    e.preventDefault();

    const newUser = {
      ...formData,
      color: colors[Math.floor(Math.random() * colors.length)],
    };

    setAllUsers([...allUsers, newUser]);

    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      role: "",
      image: "",
      gender: "",
    });
  };

  // DELETE FUNCTION
  const deleteUser = (index) => {
    const updatedUsers = allUsers.filter((_, i) => i !== index);
    setAllUsers(updatedUsers);
  };

  return (
    <div className="main-layout">
      {/* FORM */}
      <section className="contact">
        <h2 className="title">Add Contact</h2>

        <form className="form" onSubmit={submitHandler}>
          <input
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <input
            name="company"
            placeholder="Company"
            value={formData.company}
            onChange={handleChange}
            required
          />

          <input
            name="role"
            placeholder="Role / Position"
            value={formData.role}
            onChange={handleChange}
            required
          />

          <input
            name="image"
            placeholder="Image URL"
            value={formData.image}
            onChange={handleChange}
            required
          />

          {/* GENDER */}
          <div className="gender">
            <label>
              <input
                type="radio"
                name="gender"
                value="male"
                checked={formData.gender === "male"}
                onChange={handleChange}
                required
              />
              Male
            </label>

            <label>
              <input
                type="radio"
                name="gender"
                value="female"
                checked={formData.gender === "female"}
                onChange={handleChange}
                required
              />
              Female
            </label>
          </div>

          <button type="submit">ADD CONTACT</button>
        </form>
      </section>

      {/* CARDS */}
      <section className="cards-section">
        <div className="card-container">
          {allUsers.map((user, i) => (
            <div className="card" key={i} style={{ background: user.color }}>
              <div className="card-header">
                <img
                  src={user.image}
                  alt="profile"
                  className="avatar"
                />
              </div>

              <h3>{user.name}</h3>
              <p className="role">{user.role}</p>

              <p><strong>Company:</strong> {user.company}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Phone:</strong> {user.phone}</p>

              <div className="card-footer">
                <span className={`gender-badge ${user.gender}`}>
                  {user.gender}
                </span>

                <button
                  className="delete-btn"
                  onClick={() => deleteUser(i)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Contact;
