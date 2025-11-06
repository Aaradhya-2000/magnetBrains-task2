import React from 'react';
import { Link } from 'react-router-dom'; // If using React Router for navigation

const SuccessPage = () => {
  return (
    <div style={styles.container}>
      <div style={styles.successBox}>
        <h1 style={styles.successMessage}>Success!</h1>
        <p style={styles.description}>Your operation has been successfully completed. Thank you for your submission.</p>
        <Link to="/" style={styles.button}>Go to Home</Link>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    backgroundColor: '#f4f7fc',
    margin: 0,
  },
  successBox: {
    textAlign: 'center',
    backgroundColor: 'white',
    borderRadius: '10px',
    padding: '40px',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    width: '80%',
    maxWidth: '500px',
  },
  successMessage: {
    color: '#4caf50',
    fontSize: '36px',
  },
  description: {
    color: '#555',
    fontSize: '18px',
  },
  button: {
    display: 'inline-block',
    backgroundColor: '#4caf50',
    color: 'white',
    padding: '12px 20px',
    fontSize: '18px',
    border: 'none',
    borderRadius: '5px',
    textDecoration: 'none',
    marginTop: '20px',
  },
  buttonHover: {
    backgroundColor: '#45a049',
  },
};

export default SuccessPage;
