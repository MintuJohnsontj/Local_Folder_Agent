import React from 'react';

function CodeViewer({ code }) {
  return (
    <pre style={{
      backgroundColor: '#f4f4f4',
      padding: '10px',
      borderRadius: '5px',
      whiteSpace: 'pre-wrap'
    }}>
      {code}
    </pre>
  );
}

export default CodeViewer;
