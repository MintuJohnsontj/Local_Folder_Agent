import React, { useState, useEffect } from 'react';
import CodeViewer from './CodeViewer';
import Sidebar from './Sidebar';

function App() {
  const [files, setFiles] = useState([]);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [codeContents, setCodeContents] = useState({});

  useEffect(() => {
    fetch('http://localhost:8000/list-files')
      .then((res) => res.json())
      .then((data) => setFiles(data.files));
  }, []);

  useEffect(() => {
    selectedFiles.forEach((file) => {
      if (!codeContents[file]) {
        fetch(`http://localhost:8000/code/${file}`)
          .then((res) => res.text())
          .then((text) =>
            setCodeContents((prev) => ({ ...prev, [file]: text }))
          );
      }
    });
  }, [selectedFiles, codeContents]);

  const MAX_FILES = 4;

  const handleSelectFile = (file) => {
    setSelectedFiles((prev) => {
      if (prev.includes(file)) return prev; // already selected
      if (prev.length === MAX_FILES) return [...prev.slice(1), file]; // keep last 2 + new
      return [...prev, file];
    });
  };

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar files={files} onSelect={handleSelectFile} />
      <div style={{ flex: 1, display: 'flex', padding: '20px', gap: '20px' }}>
        {selectedFiles.map((file) => (
          <div key={file} style={{ flex: 1 }}>
            <h2>{file}</h2>
            <CodeViewer code={codeContents[file] || ''} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
