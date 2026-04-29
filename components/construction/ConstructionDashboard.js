'use client'

import { useState } from 'react'

export default function ConstructionPage() {
  const [darkMode, setDarkMode] = useState(false)

  const styles = {
    container: { minHeight: '100vh', background: darkMode ? '#0a0f1a' : '#f0f4f8', direction: 'rtl', fontFamily: 'Cairo', padding: '20px' },
    header: { background: darkMode ? '#1a1f2e' : '#fff', padding: '16px 24px', borderRadius: '12px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    button: { background: '#1e3a5f', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer' },
    card: { background: darkMode ? '#1a1f2e' : '#fff', borderRadius: '12px', padding: '20px', marginBottom: '16px' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' },
    homeButton: { background: '#64748b', marginLeft: '10px' }
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div><span style={{ fontSize: '24px' }}>🏗️</span><strong style={{ fontSize: '20px' }}> نظام المقاولات</strong></div>
        <div>
          <button onClick={() => setDarkMode(!darkMode)} style={styles.button}>{darkMode ? '☀️' : '🌙'}</button>
          <button onClick={() => window.location.href = '/'} style={{ ...styles.button, ...styles.homeButton }}>🏠 الرئيسية</button>
        </div>
      </div>
      <div style={styles.card}>
        <h3>🏗️ مرحباً بك في نظام المقاولات</h3>
        <p>نظام إدارة المشاريع والمقاولات - قيد التطوير</p>
      </div>
    </div>
  )
}
