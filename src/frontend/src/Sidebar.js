function Sidebar({ files, onSelect }) {
  return (
    <div style={{
      width: '200px',
      borderRight: '1px solid #ccc',
      padding: '10px',
      height: '100vh',
      overflowY: 'auto'
    }}>
      <h3>Files</h3>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {files.map((file) => (
          <li key={file}>
            <button
              style={{
                background: 'none',
                border: 'none',
                color: 'blue',
                cursor: 'pointer',
                textAlign: 'left',
                padding: '5px 0'
              }}
              onClick={() => onSelect(file)}
            >
              {file}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;
