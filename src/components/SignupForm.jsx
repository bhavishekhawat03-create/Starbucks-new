// import React, { useState } from "react";
// import "../styles/SignupForm.css";
// import { Link } from "react-router-dom";


// function SignupForm() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Form submitted:", formData);
//     alert("Form submitted! Check console for data.");
//     setFormData({ name: "", email: "", password: "" });
//   };

//   return (
//     <div className="signup-page">
//       {/* <h2>Join Starbucks Rewards</h2> */}
//       <form className="signup-form" onSubmit={handleSubmit}>
        
//         <input
//           type="text"
//           name="name"
//           placeholder="Full Name"
//           value={formData.name}
//           onChange={handleChange}
//           required
//         />
//         <input
//           type="email"
//           name="email"
//           placeholder="Email"
//           value={formData.email}
//           onChange={handleChange}
//           required
//         />
//         <input
//           type="password"
//           name="password"
//           placeholder="Password"
//           value={formData.password}
//           onChange={handleChange}
//           required
//         />
//         <button type="submit">Sign Up</button>
//       </form>
//     </div>
//   );
// }

// export default SignupForm;


import { useState } from "react";
import "../styles/SignupForm.css";

function SignupForm() {

  const [formData, setFormData] = useState({
    firstName: "",
    email: "",
    password: "",
    agree: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Account created!");
  };

  return (
    
    <div className="signup-page">
      <form className="signup-form" onSubmit={handleSubmit}>
        <h2 className="text-center">CREATE AN ACCOUNT</h2>
        <p className="subtitle">
        
        </p>

        <p className="required-note">
          <span>*</span> indicates required field
        </p>

        {/* Personal Information */}
        <h3 className="section-title">Personal Information</h3>

        <div className="form-group">
          <label htmlFor="firstName">
             {/* //htmlFor instead of for */}
            First name <span>*</span>
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            value={formData.firstName}
            onChange={handleChange}
            required
          />
        </div>

        {/* Account Security */}
        <h3 className="section-title">Account Security</h3>
        <p className="helper-text">This will be your username</p>

        <div className="form-group">
          <label htmlFor="email">
            Email address <span>*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">
            Create a password <span>*</span>
          </label>
          <input
            id="password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <p className="password-hint">
            8 to 25 characters long that includes at least 1 uppercase and
            1 lowercase letter, 1 number and 1 special character like an
            exclamation point or asterisk.
          </p>
        </div>

        <p className="link-text">Already have a Starbucks gift card?</p>

        {/* Marketing */}
        <h3 className="section-title">Collect more Stars & Earn Rewards</h3>
        <p className="helper-text">
          Email is a great way to know about offers and what’s new from Starbucks.
        </p>

        <div className="checkbox-group">
          <input
            type="checkbox"
            id="emailOffers"
            name="emailOffers"
          />
          <label htmlFor="emailOffers">
            Yes, I’d like email from Starbucks about initiatives, announcements
            and product offers.
          </label>
        </div>

        {/* Terms */}
        <div className="checkbox-group">
          <input
            type="checkbox"
            id="agree"
            name="agree"
            checked={formData.agree}

            onChange={handleChange}
            required
          />
          <label htmlFor="agree">
            <span>*</span> I agree to the{" "}
            <strong>Starbucks® Rewards Terms</strong> and the{" "}
            <strong>Starbucks Card Terms</strong> and have read the{" "}
            <strong>Starbucks Privacy Statement</strong>.
          </label>
        </div>

        <button type="submit" className="create-btn">
          Create account
        </button>
      </form>
    </div>
  );
}

export default SignupForm;
