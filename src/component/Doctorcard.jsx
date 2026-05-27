import React from 'react'

function Doctorcard(props) {

  const styles = {
    card: {
      width: '220px',
      padding: '20px',
      border: '1px solid #ccc',
      borderRadius: '10px',
      textAlign: 'center',
      backgroundColor: '#fff',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    },

    image: {
      width: '100px',
      height: '100px',
      borderRadius: '50%',
      objectFit: 'cover'
    },

    title: {
      fontSize: '24px',
      margin: '10px 0'
    },

    specialization: {
      color: 'gray',
      marginBottom: '5px'
    },

    gender: {
      marginBottom: '15px'
    },

    button: {
      padding: '8px 16px',
      border: 'none',
      borderRadius: '5px',
      backgroundColor: 'blue',
      color: 'white',
      cursor: 'pointer'
    }
  }

  return (
    <div style={styles.card}>
      <img 
        src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500"
        alt="Doctor"
        style={styles.image}
      />

      <h1 style={styles.title}>{props.name}</h1>

      <div style={styles.specialization}>
        {props.specialization}
      </div>

      <p style={styles.gender}>{props.gender}</p>

      <button style={styles.button}>
        View More
      </button>
    </div>
  )
}

export default Doctorcard