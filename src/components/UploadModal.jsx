import { useState } from 'react';
import { PORTFOLIO_CATEGORIES } from '../data/content';

const UploadModal = ({ isOpen, onClose, onUpload }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('character');
  const [preview, setPreview] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onload = (ev) => setPreview(ev.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedFile && title) {
      onUpload({ title, category, image: preview });
      setSelectedFile(null);
      setTitle('');
      setPreview(null);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.7)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 200,
        padding: 16
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'white',
          borderRadius: 16,
          padding: 24,
          maxWidth: 500,
          width: '100%'
        }}
      >
        <h2 style={{ marginBottom: 20, textAlign: 'center' }}>添加照片</h2>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <label style={{ display: 'block', marginBottom: 8 }}>照片标题</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="输入照片标题..."
              style={{
                width: '100%',
                padding: 12,
                borderRadius: 8,
                border: '1px solid #ddd',
                fontSize: 16
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: 8 }}>分类</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{
                width: '100%',
                padding: 12,
                borderRadius: 8,
                border: '1px solid #ddd',
                fontSize: 16
              }}
            >
              {PORTFOLIO_CATEGORIES.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: 8 }}>选择照片</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              style={{
                width: '100%',
                padding: 8,
                fontSize: 14
              }}
            />
          </div>

          {preview && (
            <div>
              <p style={{ marginBottom: 8 }}>预览：</p>
              <img
                src={preview}
                alt="预览"
                style={{
                  width: '100%',
                  maxHeight: 300,
                  objectFit: 'contain',
                  borderRadius: 8
                }}
              />
            </div>
          )}

          <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 20 }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                padding: '10px 24px',
                border: '1px solid #ddd',
                borderRadius: 999,
                background: 'white',
                cursor: 'pointer'
              }}
            >
              取消
            </button>
            <button
              type="submit"
              disabled={!selectedFile || !title}
              style={{
                padding: '10px 24px',
                border: 'none',
                borderRadius: 999,
                background: !selectedFile || !title ? '#ccc' : '#e8a04a',
                color: 'white',
                cursor: !selectedFile || !title ? 'not-allowed' : 'pointer'
              }}
            >
              确认添加
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UploadModal;
