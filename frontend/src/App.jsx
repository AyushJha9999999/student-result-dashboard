import React, { useState } from 'react';
import axios from 'axios';
import { Search, GraduationCap, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const API_BASE = 'http://localhost:5000/api';

function App() {
  const [usn, setUsn] = useState('');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedSemester, setSelectedSemester] = useState(null);

  const fetchResults = async (e) => {
    e.preventDefault();
    if (!usn) return;
    
    setLoading(true);
    setError('');
    setData(null);
    setSelectedSemester(null);

    try {
      const response = await axios.get(`${API_BASE}/results/${usn.toUpperCase().trim()}`);
      setData(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please check your DB connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '0.5rem', background: 'linear-gradient(to right, #60a5fa, #3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
        >
          Student Result Portal
        </motion.h1>
        <p style={{ color: '#94a3b8' }}>Advanced Management & Performance Tracking</p>
      </header>

      <section style={{ maxWidth: '600px', margin: '0 auto 4rem' }}>
        <form onSubmit={fetchResults} className="search-container glass-card">
          <div className="search-input-wrapper">
            <Search size={20} className="search-icon" />
            <input 
              type="text" 
              className="input-field" 
              placeholder="Enter USN (e.g. 1DS23IS129)" 
              value={usn}
              onChange={(e) => setUsn(e.target.value)}
            />
          </div>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>
        {error && (
          <motion.p 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            style={{ color: '#ef4444', textAlign: 'center', marginTop: '1rem', fontWeight: 500 }}
          >
            {error}
          </motion.p>
        )}
      </section>

      <AnimatePresence>
        {data && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            {/* Summary Header */}
            <div className="glass-card" style={{ marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                  <div style={{ background: 'rgba(59, 130, 246, 0.2)', padding: '1rem', borderRadius: '1rem' }}>
                    <User size={32} color="#3b82f6" />
                  </div>
                  <div>
                    <h2 style={{ margin: 0, fontSize: '1.5rem' }}>{data.student.student_name}</h2>
                    <p style={{ margin: 0, color: '#94a3b8' }}>USN: {data.student.usn}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Semester Selection */}
            <div className="glass-card" style={{ marginBottom: '2rem' }}>
              <h3 style={{ marginTop: 0, marginBottom: '1.5rem', color: '#fff', fontSize: '1.2rem' }}>Select Semester</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: '1rem' }}>
                {[1, 2, 3, 4, 5, 6, 7, 8].map(sem => (
                  <button
                    key={sem}
                    onClick={() => setSelectedSemester(sem.toString())}
                    className={`sem-btn ${selectedSemester === sem.toString() ? 'active' : ''}`}
                  >
                    Sem {sem}
                  </button>
                ))}
              </div>
            </div>

            {/* Result Table */}
            {selectedSemester && data.semesters[selectedSemester] && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="table-container fade-in"
              >
                <table className="result-table">
                  <thead>
                    <tr>
                      <th style={{width: '50%'}}>COURSE</th>
                      <th>CREDITS REGISTERED</th>
                      <th>GRADE</th>
                      <th>GRADE POINTS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.semesters[selectedSemester].map((course, idx) => (
                      <tr key={idx}>
                        <td>{course.course}</td>
                        <td style={{ textAlign: 'center' }}>{course.credits}</td>
                        <td style={{ textAlign: 'center' }}>{course.grade}</td>
                        <td style={{ textAlign: 'center' }}>{course.points}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {!data && !loading && (
        <div style={{ textAlign: 'center', marginTop: '5rem', opacity: 0.5 }}>
          <GraduationCap size={80} style={{ marginBottom: '1rem' }} />
          <p>Enter a USN from the provided dataset to see results</p>
          <div style={{ marginTop: '1rem', fontSize: '0.875rem', color: '#94a3b8' }}>
            Try: 1DS23IS129, 1DS23IS130, 1DS23IS140
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
