import { useState } from "react";

const Contact = () => {
  // State for form inputs
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    query: "",
  });

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload
    console.log("Form submitted:", formData);

    // Example: Show alert
    alert(`Thank you, ${formData.name}! We received your query.`);

    // Reset form
    setFormData({ name: "", email: "", query: "" });
  };

  return (
    <div className="contact-container">
      <div className="contact-header">
        <h1>CONTACT US</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. 
          Enim reprehenderit velit, deserunt laudantium, in similique sint quaerat ut debitis porro commodi? 
          Explicabo mollitia, alias dolor sequi saepe modi? Quae, excepturi!
        </p>
        <div className="contact-buttons">
          <button onClick={() => alert("Opening Support Chat...")}>Via Support Chat</button>
          <button onClick={() => alert("Calling Support...")}>Via Call</button>
        </div>
      </div>

      <div className="contact-email">
        <button onClick={() => alert("Opening Email Support...")}>Via Email</button>
      </div>

      <div className="contact-form">
        <form onSubmit={handleSubmit}>
          <input 
            type="text" 
            name="name"
            placeholder="Name" 
            value={formData.name} 
            onChange={handleChange}
            required 
          />
          <input 
            type="email" 
            name="email"
            placeholder="Email" 
            value={formData.email} 
            onChange={handleChange}
            required 
          />
          <input 
            type="text" 
            name="query"
            placeholder="Query" 
            value={formData.query} 
            onChange={handleChange}
            required 
          />
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
