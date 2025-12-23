import React from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginUser } from './store';

function SignIn() {
  const { register, handleSubmit } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    dispatch(loginUser(data));
    navigate("/Home");
  };

  // Inline Styles
  const containerStyle = {
    height: '50vh',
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
    width: '340px',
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
    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
    outline: 'none',
    backgroundColor: '#000000ff',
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

  const linkStyle = {
    textAlign: 'center',
    fontSize: '14px',
    color: '#6c757d',
    marginTop: '12px',
  };

  const headingStyle = {
    textAlign: 'center',
    color: '#343a40',
    marginBottom: '10px',
    fontWeight: '600',
    fontSize: '22px',
  };

  // Focus and blur handlers for inputs
  const handleFocus = (e) => {
    e.target.style.borderColor = '#007bff';
    e.target.style.boxShadow = '0 0 6px rgba(0, 123, 255, 0.5)';
  };

  const handleBlur = (e) => {
    e.target.style.borderColor = '#ced4da';
    e.target.style.boxShadow = 'none';
  };

  // Hover handlers for button
  const handleBtnHover = (e) => {
    e.target.style.backgroundColor = '#0056b3';
    e.target.style.boxShadow = '0 6px 12px rgba(0, 86, 179, 0.4)';
  };

  const handleBtnLeave = (e) => {
    e.target.style.backgroundColor = '#007bff';
    e.target.style.boxShadow = 'none';
  };

  // Hover handlers for signup link
  const handleLinkHover = (e) => {
    e.target.style.textDecoration = 'underline';
  };

  const handleLinkLeave = (e) => {
    e.target.style.textDecoration = 'none';
  };

  return (
    <div style={containerStyle}>
      <form onSubmit={handleSubmit(onSubmit)} style={formStyle}>
        <h2 style={headingStyle}>Welcome Back</h2>

        <input
          type="text"
          placeholder="Username"
          {...register('username', { required: true })}
          style={inputStyle}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />

        <input
          type="password"
          placeholder="Password"
          {...register('password', { required: true })}
          style={inputStyle}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />

        <button
          type="submit"
          style={buttonStyle}
          onMouseOver={handleBtnHover}
          onMouseOut={handleBtnLeave}
        >
          Sign In
        </button>

        <p style={linkStyle}>
          New user?{' '}
          <a
            href="/SignUp"
            style={{
              color: '#007bff',
              textDecoration: 'none',
              fontWeight: '500',
              cursor: 'pointer',
            }}
            onMouseOver={handleLinkHover}
            onMouseOut={handleLinkLeave}
          >
            Sign Up
          </a>
        </p>
      </form>
    </div>
  );
}

export default SignIn;
