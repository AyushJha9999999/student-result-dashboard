import React, { useState } from 'react';
import axios from 'axios';
import { Search, GraduationCap, BookOpen, Calculator, Award, ChevronRight, User, FlaskConical, ClipboardList, PieChart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const API_BASE = 'http://localhost:5000/api';

function App() {
  const [usn, setUsn] = useState('');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedSubject, setSelectedSubject] = useState(null);

  const fetchResults = async (e) => {
    e.preventDefault();
    if (!usn) return;
    
    setLoading(true);
    setError('');
    setData(null);
    setSelectedSubject(null);

    try {
      const response = await axios.get(`${API_BASE}/results/${usn.toUpperCase().trim()}`);
      setData(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please check your DB connection.');
    } finally {
      setLoading(false);
    }
  };

  const totals = data ? {
    theory: data.results.reduce((acc, curr) => acc + curr.theory_marks, 0),
    lab: data.results.reduce((acc, curr) => acc + curr.lab_marks, 0),
    overall: data.results.reduce((acc, curr) => acc + curr.final_total, 0),
    count: data.results.length
  } : null;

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
        <form onSubmit={fetchResults} className="glass-card" style={{ display: 'flex', gap: '1rem', padding: '1.5rem' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
            <input 
              type="text" 
              className="input-field" 
              placeholder="Enter USN (e.g. 1DS23IS129)" 
              value={usn}
              onChange={(e) => setUsn(e.target.value)}
              style={{ paddingLeft: '3rem' }}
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
                
                <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                  <div style={{ textAlign: 'center', padding: '0.5rem 1.5rem', background: 'rgba(255,255,255,0.03)', borderRadius: '1rem' }}>
                    <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.75rem', textTransform: 'uppercase' }}>Subject Total</p>
                    <p style={{ margin: 0, fontSize: '1.5rem', fontWeight: 700, color: '#60a5fa' }}>{totals.theory}</p>
                  </div>
                  <div style={{ textAlign: 'center', padding: '0.5rem 1.5rem', background: 'rgba(255,255,255,0.03)', borderRadius: '1rem' }}>
                    <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.75rem', textTransform: 'uppercase' }}>Lab Total</p>
                    <p style={{ margin: 0, fontSize: '1.5rem', fontWeight: 700, color: '#a78bfa' }}>{totals.lab}</p>
                  </div>
                  <div style={{ textAlign: 'center', padding: '0.5rem 1.5rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '1rem', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
                    <p style={{ margin: 0, color: '#3b82f6', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 600 }}>Overall Total</p>
                    <p style={{ margin: 0, fontSize: '1.75rem', fontWeight: 800, color: '#fff' }}>{totals.overall}</p>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
              {data.results.map((res, index) => (
                <motion.div 
                  key={index}
                  whileHover={{ translateY: -5, background: 'rgba(59, 130, 246, 0.1)' }}
                  className="glass-card" 
                  style={{ padding: '1.5rem', cursor: 'pointer', transition: 'all 0.3s ease' }}
                  onClick={() => setSelectedSubject(res)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                    <div style={{ background: 'rgba(255, 255, 255, 0.05)', padding: '0.6rem', borderRadius: '0.75rem' }}>
                      <BookOpen size={20} color="#60a5fa" />
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff' }}>{res.final_total}</div>
                      <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>TOTAL MARKS</div>
                    </div>
                  </div>
                  <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.1rem', lineHeight: '1.4' }}>{res.subject_name}</h3>
                  
                  <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                    <div style={{ flex: 1 }}>
                      <p style={{ margin: 0, fontSize: '0.7rem', color: '#94a3b8' }}>THEORY</p>
                      <p style={{ margin: 0, fontWeight: 600 }}>{res.theory_marks}</p>
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ margin: 0, fontSize: '0.7rem', color: '#94a3b8' }}>LAB</p>
                      <p style={{ margin: 0, fontWeight: 600 }}>{res.lab_marks}</p>
                    </div>
                    <div style={{ flex: 1, textAlign: 'right' }}>
                      <p style={{ margin: 0, fontSize: '0.7rem', color: '#94a3b8' }}>GRADE</p>
                      <p style={{ margin: 0, fontWeight: 700, color: res.final_total >= 40 ? '#10b981' : '#ef4444' }}>
                        {res.final_total >= 45 ? 'S' : res.final_total >= 40 ? 'A' : 'B'}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {selectedSubject && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card" 
                style={{ marginTop: '3rem', position: 'relative', overflow: 'hidden' }}
              >
                <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: '#3b82f6' }}></div>
                <h3 style={{ marginTop: 0, marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <PieChart size={24} color="#3b82f6" /> Detailed Performance: {selectedSubject.subject_name}
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '2rem' }}>
                  <div style={{ textAlign: 'center', padding: '1.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '1rem' }}>
                    <FlaskConical size={32} color="#a78bfa" style={{ marginBottom: '1rem' }} />
                    <p style={{ color: '#94a3b8', margin: '0 0 0.5rem 0' }}>Theory Component</p>
                    <div style={{ fontSize: '2.5rem', fontWeight: 800 }}>{selectedSubject.theory_marks}</div>
                  </div>
                  <div style={{ textAlign: 'center', padding: '1.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '1rem' }}>
                    <ClipboardList size={32} color="#60a5fa" style={{ marginBottom: '1rem' }} />
                    <p style={{ color: '#94a3b8', margin: '0 0 0.5rem 0' }}>Lab Component</p>
                    <div style={{ fontSize: '2.5rem', fontWeight: 800 }}>{selectedSubject.lab_marks}</div>
                  </div>
                  <div style={{ textAlign: 'center', padding: '1.5rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '1rem' }}>
                    <Award size={32} color="#fbbf24" style={{ marginBottom: '1rem' }} />
                    <p style={{ color: '#94a3b8', margin: '0 0 0.5rem 0' }}>Final Evaluation</p>
                    <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#3b82f6' }}>{selectedSubject.final_total}</div>
                  </div>
                </div>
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
