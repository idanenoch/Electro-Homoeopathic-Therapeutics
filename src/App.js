import { useEffect, useState } from 'react';
import './App.css';

function App() {
  // 📦 State
  const [data, setData] = useState([]);
  const [visibleIndex, setVisibleIndex] = useState(null);
  const [selectedLetter, setSelectedLetter] = useState('A');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const validUsername = 'admin';
  const validPassword = '1234';
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  // 🔁 Load JSON data
  useEffect(() => {
    fetch('/therapeutics.json')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load JSON');
        return res.json();
      })
      .then(setData)
      .catch((error) => console.error('Error loading JSON:', error));
  }, []);

  // 🔐 Login
  const handleLogin = (e) => {
    e.preventDefault();
    if (username === validUsername && password === validPassword) {
      setIsLoggedIn(true);
    } else {
      alert('Invalid username or password');
    }
  };

  // 🔙 Logout Button
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername('');
    setPassword('');
  };

  const handleLetterClick = (letter) => {
    setSelectedLetter(letter);
    setVisibleIndex(null);
    setSearchTerm('');
  };

  const toggleDescription = (index) => {
    setVisibleIndex(visibleIndex === index ? null : index);
  };

  // 🔍 Search & Filter 
  const filteredData = data
    .filter(item => {
      const conditionText = item.condition || '';
      if (searchTerm.trim()) {
        return conditionText.toLowerCase().includes(searchTerm.toLowerCase());
      }
      return conditionText.toUpperCase().startsWith(selectedLetter);
    })
    .sort((a, b) => {
      const conditionA = a.condition || '';
      const conditionB = b.condition || '';
      return conditionA.localeCompare(conditionB);
    });

  // ⭐ UNIVERSAL PRESCRIPTION DISPLAY
  const renderPrescriptionBlock = (item) => {
    if (Array.isArray(item.sub_conditions)) {
      return (
        <ul>
          {item.sub_conditions.map((sub, i) => (
            <li key={i}>
              <b>{sub.type}:</b> {sub.prescription}
            </li>
          ))}
        </ul>
      );
    }

    if (Array.isArray(item.prescriptions)) {
      return (
        <ul>
          {item.prescriptions.map((p, i) => (
            <li key={i}>{p}</li>
          ))}
        </ul>
      );
    }

    if (Array.isArray(item.prescription)) {
      return (
        <ul>
          {item.prescription.map((p, i) => (
            <li key={i}>{p}</li>
          ))}
        </ul>
      );
    }

    if (typeof item.prescription === "string") {
      return (
        <ul>
          <li>{item.prescription}</li>
        </ul>
      );
    }

    return (
      <p style={{ fontStyle: 'italic' }}>No prescriptions listed for this condition.</p>
    );
  };

  // 🔐 Login UI
  if (!isLoggedIn) {
    return (
      <div style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
        <video
          autoPlay
          muted
          loop
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            minWidth: '100%',
            minHeight: '100%',
            objectFit: 'cover',
            zIndex: -1,
          }}
        >
          <source src="/video12.mp4" type="video/mp4" />
        </video>

        <div style={{
          position: 'relative',
          zIndex: 1,
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          padding: '30px',
          borderRadius: '10px',
          width: '300px',
          margin: 'auto',
          marginTop: '10%',
          boxShadow: '0 0 15px rgba(0,0,0,0.3)',
        }}>
          <h2>Login</h2>
          <form onSubmit={handleLogin}>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={{ width: '100%', padding: '10px', marginBottom: '10px' }}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ width: '100%', padding: '10px', marginBottom: '10px' }}
              required
            />
            <button type="submit" style={{
              width: '100%',
              padding: '10px',
              backgroundColor: '#4CAF50',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
            }}>
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ⭐ MAIN PAGE
  return (
    <div
      style={{
        backgroundImage: "url('/bg1.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        minHeight: '100vh',
        padding: '20px',
        color: 'white',
        fontSize: '20px'
      }}
    >

      {/* 🔐 LOGOUT BUTTON */}
      <button
        onClick={handleLogout}
        style={{
          position: 'fixed',
          bottom: 20,
          right: 20,
          backgroundColor: 'blue',
          color: 'white',
          padding: '12px 20px',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          fontWeight: 'bold',
          fontSize: '18px',
          zIndex: 999
        }}
      >
        ⬅ Logout
      </button>

      {/* 🔍 Search */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <h1 style={{ fontSize: '32px' }}>Electro-Homoeopathic Therapeutics</h1>

        <div>
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              padding: '10px',
              fontSize: '18px',
              borderRadius: '5px',
              border: '1px solid #ccc',
              width: '220px',
            }}
          />
        </div>
      </div>

      {/* 🔤 A-Z Filter */}
      <div style={{ marginTop: '20px', marginBottom: '20px' }}>
        {alphabet.map((letter) => (
          <button
            key={letter}
            onClick={() => handleLetterClick(letter)}
            style={{
              margin: '3px',
              padding: '10px 14px',
              backgroundColor: selectedLetter === letter ? '#4949e4ff' : '#f0f0f0',
              color: 'black',
              border: '1px solid #ccc',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '18px'
            }}
          >
            {letter}
          </button>
        ))}
      </div>

      {/* 📄 Term List */}
      {filteredData.length === 0 ? (
        <p>No entries found for "{searchTerm || selectedLetter}"</p>
      ) : (
        filteredData.map((item, index) => (
          <div key={index} style={{ marginBottom: '20px' }}>
            <button
              onClick={() => toggleDescription(index)}
              style={{
                padding: '12px 24px',
                backgroundColor: '#4CAF50',
                color: visibleIndex === index ? 'white' : 'black',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                fontSize: '20px'
              }}
            >
              {item.condition || "Unknown Condition"}
            </button>

            {visibleIndex === index && (
              <div style={{
                marginTop: '10px',
                color: 'black',
                backgroundColor: 'rgba(255,255,255,0.85)',
                padding: '15px',
                borderRadius: '8px',
                fontSize: '18px',
                lineHeight: '1.5'
              }}>
                {renderPrescriptionBlock(item)}
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default App;
