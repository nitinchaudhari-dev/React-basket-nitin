import React from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { registerUser } from './store';

function SignUp() {
  const { register, handleSubmit } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    dispatch(registerUser(data));
    alert("Registration Successful");
    navigate("/SignIn");
  };

  // Styles matching SignIn component
  const containerStyle = {
    height: 'auto',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: 'linear-gradient(to right, #dbe9f4, #fefefe)',
    fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
    marginTop:"168px",
    marginLeft: "548px",
  };

  const formStyle = {
    backgroundColor: '#ffffff',
    padding: '40px 35px',
    borderRadius: '14px',
    boxShadow: '0 12px 30px rgba(0, 0, 0, 0.1)',
    width: '360px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    transition: 'transform 0.3s ease',
  };

  const inputStyle = {
    padding: '14px 16px',
    fontSize: '16px',
    borderRadius: '8px',
    border: '1px solid #ced4da',
    backgroundColor: '#000000ff',
    color: '#ffffff',
    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
    outline: 'none',
  };

  const buttonStyle = {
    padding: '14px',
    backgroundColor: '#007bff',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '16px',
    transition: 'background-color 0.3s ease, box-shadow 0.3s ease',
    letterSpacing: '0.5px',
  };

  const headingStyle = {
    textAlign: 'center',
    color: '#343a40',
    marginBottom: '10px',
    fontWeight: '600',
    fontSize: '22px',
  };

  const labelStyle = {
    fontWeight: '500',
    color: '#343a40',
    fontSize: '15px',
    marginBottom: '4px',
  };

  const genderGroupStyle = {
    display: 'flex',
    gap: '20px',
    marginTop: '8px',
  };

  const radioLabelStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '15px',
    cursor: 'pointer',
    color: '#444',
  };

  const radioInputStyle = {
    width: '18px',
    height: '18px',
    cursor: 'pointer',
    accentColor: '#007bff',
  };

  const handleFocus = (e) => {
    e.target.style.borderColor = '#007bff';
    e.target.style.boxShadow = '0 0 6px rgba(0, 123, 255, 0.5)';
  };

  const handleBlur = (e) => {
    e.target.style.borderColor = '#ced4da';
    e.target.style.boxShadow = 'none';
  };

  const handleBtnHover = (e) => {
    e.target.style.backgroundColor = '#0056b3';
    e.target.style.boxShadow = '0 6px 12px rgba(0, 86, 179, 0.4)';
  };

  const handleBtnLeave = (e) => {
    e.target.style.backgroundColor = '#007bff';
    e.target.style.boxShadow = 'none';
  };

  return (
    <div style={containerStyle}>
      <form onSubmit={handleSubmit(onSubmit)} style={formStyle}>
        <h2 style={headingStyle}>Create Your Account</h2>

        {/* Username */}
        <input
          type="text"
          placeholder="Username"
          {...register('username', { required: true })}
          style={inputStyle}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          {...register('password', { required: true })}
          style={inputStyle}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />

        {/* Gender */}
        <div>
          <label style={labelStyle}>Gender</label>
          <div style={genderGroupStyle}>
            <label style={radioLabelStyle}>
              <input
                type="radio"
                value="m"
                {...register('gender', { required: true })}
                style={radioInputStyle}
              />
              Male
            </label>
            <label style={radioLabelStyle}>
              <input
                type="radio"
                value="f"
                {...register('gender', { required: true })}
                style={radioInputStyle}
              />
              Female
            </label>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          style={buttonStyle}
          onMouseOver={handleBtnHover}
          onMouseOut={handleBtnLeave}
        >
          Sign Up
        </button>
      </form>
    </div>
  );
}

export default SignUp;
