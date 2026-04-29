// frontend/components/common/AIAssistant.js
import { useState } from 'react';
import { Card } from './Card';
import { Button } from './Button';
import { Input } from './Input';

export function AIAssistant({ system, darkMode }) {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState([]);

  const askAI = async () => {
    if (!query.trim()) return;
    
    setLoading(true);
    const userMessage = { role: 'user', content: query, timestamp: new Date().toLocaleTimeString('ar-EG') };
    setChatHistory(prev => [...prev, userMessage]);
    
    try {
      const res = await fetch('/api/ai-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, system }),
      });
      const data = await res.json();
      
      const aiMessage = { role: 'assistant', content: data.response, timestamp: new Date().toLocaleTimeString('ar-EG') };
      setChatHistory(prev => [...prev, aiMessage]);
      setResponse(data.response);
    } catch (err) {
      const errorMessage = { role: 'assistant', content: '⚠️ عذراً، حدث خطأ. يرجى المحاولة مرة أخرى.', timestamp: new Date().toLocaleTimeString('ar-EG') };
      setChatHistory(prev => [...prev, errorMessage]);
    }
    setLoading(false);
    setQuery('');
  };

  const quickQuestions = [
    { icon: '📊', text: 'عرض إحصائيات النظام' },
    { icon: '💡', text: 'قدم لي توصيات' },
    { icon: '⚠️', text: 'عرض التنبيهات' },
  ];

  return (
    <Card title="🤖 المساعد الذكي" darkMode={darkMode}>
      <div style={{ display: 'flex', flexDirection: 'column', height: '500px' }}>
        {/* Chat History */}
        <div style={{ flex: 1, overflowY: 'auto', marginBottom: '16px', padding: '8px' }}>
          {chatHistory.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🤖</div>
              <p>مرحباً! أنا المساعد الذكي للنظام.</p>
              <p>اسألني أي شيء عن إدارة {system === 'construction' ? 'المقاولات' : 'التصنيع'}.</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center', marginTop: '20px' }}>
                {quickQuestions.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => setQuery(q.text)}
                    style={{
                      padding: '8px 16px',
                      borderRadius: '40px',
                      border: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}`,
                      background: darkMode ? '#2d2d4a' : 'white',
                      cursor: 'pointer',
                      fontSize: '12px'
                    }}
                  >
                    {q.icon} {q.text}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            chatHistory.map((msg, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                  marginBottom: '12px'
                }}
              >
                <div
                  style={{
                    maxWidth: '80%',
                    padding: '10px 16px',
                    borderRadius: msg.role === 'user' ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
                    background: msg.role === 'user'
                      ? (darkMode ? '#3b82f6' : '#667eea')
                      : (darkMode ? '#2d2d4a' : '#f1f5f9'),
                    color: msg.role === 'user' ? 'white' : (darkMode ? 'white' : 'black'),
                    whiteSpace: 'pre-line'
                  }}
                >
                  <div style={{ fontSize: '14px', lineHeight: '1.6' }}>{msg.content}</div>
                  <div style={{ fontSize: '10px', marginTop: '4px', opacity: 0.7 }}>{msg.timestamp}</div>
                </div>
              </div>
            ))
          )}
          {loading && (
            <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '12px' }}>
              <div style={{ padding: '10px 16px', borderRadius: '20px', background: darkMode ? '#2d2d4a' : '#f1f5f9' }}>
                🤔 جاري التفكير...
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div style={{ display: 'flex', gap: '12px', borderTop: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}`, paddingTop: '16px' }}>
          <Input
            placeholder="اكتب سؤالك هنا..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            darkMode={darkMode}
            onKeyPress={(e) => e.key === 'Enter' && askAI()}
          />
          <Button onClick={askAI} disabled={loading}>
            {loading ? '...' : 'إرسال'}
          </Button>
        </div>
      </div>
    </Card>
  );
}