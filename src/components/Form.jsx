import React, { useState } from 'react';
import Input from './Input';
import Select from './Select';
import Button from './Button';

/**
 * Form Component representing a proper, realistic College Admission Form.
 * Groups fields semantically into Personal Details, Academic Background, and Program Choices.
 * Handles unified state, form validation, alerts details, and resets on submission.
 */
const Form = () => {
  // Centralized state for all registration fields
  const [formData, setFormData] = useState({
    fullName: '',
    dateOfBirth: '',
    gender: '',
    email: '',
    mobileNumber: '',
    highSchool: '',
    graduationYear: '',
    gpa: '',
    desiredMajor: '',
    admissionCategory: '',
    startTerm: '',
  });

  // Dynamic input change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Form submission handler
  const handleSubmit = (e) => {
    e.preventDefault();

    // Custom format of details for the alert
    const message = `
=========================================
      COLLEGE ADMISSION SUBMITTED
=========================================

[PERSONAL DETAILS]
- Full Name: ${formData.fullName}
- Date of Birth: ${formData.dateOfBirth}
- Gender: ${formData.gender}
- Email: ${formData.email}
- Mobile Number: ${formData.mobileNumber}

[ACADEMIC BACKGROUND]
- High School: ${formData.highSchool}
- Graduation Year: ${formData.graduationYear}
- Grade 12 Score (% / GPA): ${formData.gpa}%

[PROGRAM SELECTION]
- Desired Major: ${formData.desiredMajor}
- Admission Category: ${formData.admissionCategory}
- Start Term: ${formData.startTerm}

=========================================
We have received your application. Good luck!
=========================================
`;

    // Alert the user with the details
    alert(message);

    // Reset the state to blank values
    setFormData({
      fullName: '',
      dateOfBirth: '',
      gender: '',
      email: '',
      mobileNumber: '',
      highSchool: '',
      graduationYear: '',
      gpa: '',
      desiredMajor: '',
      admissionCategory: '',
      startTerm: '',
    });
  };

  // Dropdown options arrays
  const genderOptions = ['Male', 'Female', 'Other'];
  const gradYearOptions = ['2023', '2024', '2025', '2026'];
  const majorOptions = [
    'Computer Science & Engineering',
    'Mechanical Engineering',
    'Business Administration',
    'Electrical & Electronics',
    'Biotechnology & Sciences'
  ];
  const categoryOptions = [
    'Regular Admission',
    'Merit Scholarship',
    'International Admission'
  ];
  const termOptions = ['Fall 2026', 'Spring 2027'];

  return (
    <form className="registration-form admission-form" onSubmit={handleSubmit}>
      {/* Decorative Vector Header Graphic */}
      <div className="form-graphic-container">
        <svg className="form-header-icon" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#c084fc" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#c084fc" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="cap-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#c084fc" />
              <stop offset="50%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#6366f1" />
            </linearGradient>
            <linearGradient id="book-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#4f46e5" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="50" fill="url(#glow)" />
          <path d="M25 75 C 42 70, 60 75, 60 75 C 60 75, 78 70, 95 75 L 95 48 C 78 43, 60 48, 60 48 C 60 48, 42 43, 25 48 Z" fill="url(#book-grad)" opacity="0.6" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5"/>
          <path d="M60 48 L 60 75" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
          <path d="M60 22 L 95 36 L 60 50 L 25 36 Z" fill="url(#cap-grad)" stroke="rgba(255,255,255,0.25)" strokeWidth="1"/>
          <path d="M42 43 L 42 54 C 42 58, 78 58, 78 54 L 78 43" fill="url(#cap-grad)" opacity="0.85" stroke="rgba(255,255,255,0.15)" />
          <path d="M60 36 L 82 43 L 82 52" stroke="#c084fc" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="82" cy="52" r="3" fill="#c084fc" />
        </svg>
      </div>

      <div className="form-heading-wrapper">
        <h2 className="form-title">College Admission Form</h2>
        <p className="form-subtitle">Submit your academic details to apply for admission.</p>
      </div>

      {/* SECTION 1: Personal Details */}
      <fieldset className="form-section">
        <legend className="section-legend">Personal Details</legend>
        <div className="fields-grid">
          <Input
            label="Full Name"
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="e.g. Alice Smith"
            pattern="^[A-Za-z\s]{3,50}$"
            title="Name must contain only letters and spaces (3 to 50 characters)"
          />
          <Input
            label="Date of Birth"
            type="date"
            name="dateOfBirth"
            value={formData.dateOfBirth}
            onChange={handleChange}
            min="1960-01-01"
            max="2012-12-31"
          />
          <Select
            label="Gender"
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            options={genderOptions}
          />
          <Input
            label="Email Address"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="e.g. alice@example.com"
          />
          <Input
            label="Mobile Number"
            type="tel"
            name="mobileNumber"
            value={formData.mobileNumber}
            onChange={handleChange}
            placeholder="10-digit number"
            pattern="^[0-9]{10}$"
            title="Mobile number must be exactly 10 digits"
          />
        </div>
      </fieldset>

      {/* SECTION 2: Academic Background */}
      <fieldset className="form-section">
        <legend className="section-legend">Academic History</legend>
        <div className="fields-grid">
          <Input
            label="High School Name"
            type="text"
            name="highSchool"
            value={formData.highSchool}
            onChange={handleChange}
            placeholder="e.g. Lincoln High School"
          />
          <Select
            label="Graduation Year"
            name="graduationYear"
            value={formData.graduationYear}
            onChange={handleChange}
            options={gradYearOptions}
          />
          <Input
            label="12th Grade Score (%)"
            type="number"
            name="gpa"
            value={formData.gpa}
            onChange={handleChange}
            placeholder="e.g. 85"
            min="0"
            max="100"
          />
        </div>
      </fieldset>

      {/* SECTION 3: Program Selection */}
      <fieldset className="form-section">
        <legend className="section-legend">Program & Major Choices</legend>
        <div className="fields-grid">
          <Select
            label="Desired Major"
            name="desiredMajor"
            value={formData.desiredMajor}
            onChange={handleChange}
            options={majorOptions}
          />
          <Select
            label="Admission Category"
            name="admissionCategory"
            value={formData.admissionCategory}
            onChange={handleChange}
            options={categoryOptions}
          />
          <Select
            label="Start Term"
            name="startTerm"
            value={formData.startTerm}
            onChange={handleChange}
            options={termOptions}
          />
        </div>
      </fieldset>

      {/* Submit Button */}
      <Button type="submit" text="Submit Admission Application" />
    </form>
  );
};

export default Form;
