// frontend/components/common/SearchFilter.js
import { useState } from 'react';

export function SearchFilter({ data, onFilter, placeholder = 'بحث...', filterKeys = [] }) {
  const [searchTerm, setSearchTerm] = useState('');
  
  const handleSearch = (value) => {
    setSearchTerm(value);
    if (!value.trim()) {
      onFilter(data);
      return;
    }
    
    const filtered = data.filter(item => {
      return filterKeys.some(key => {
        const val = item[key];
        return val && val.toString().toLowerCase().includes(value.toLowerCase());
      });
    });
    onFilter(filtered);
  };
  
  return (
    <div style={{ marginBottom: '20px' }}>
      <input
        type="text"
        placeholder={placeholder}
        value={searchTerm}
        onChange={(e) => handleSearch(e.target.value)}
        style={{
          width: '100%',
          maxWidth: '300px',
          padding: '10px 16px',
          borderRadius: '40px',
          border: '1px solid #e2e8f0',
          fontSize: '14px',
          outline: 'none'
        }}
      />
    </div>
  );
}