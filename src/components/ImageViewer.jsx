const ImageViewer = ({ isOpen, image, onClose }) => {
  if (!isOpen || !image) return null;

  const download = async () => {
    try {
      const response = await fetch(image);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = image.split('/').pop() || 'image.jpg';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      const link = document.createElement('a');
      link.href = image;
      link.download = image.split('/').pop() || 'image.jpg';
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.85)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 100,
        padding: 16
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '90vw',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}
      >
        <img
          src={image}
          alt="放大图片"
          style={{
            maxWidth: '100%',
            maxHeight: '80vh',
            objectFit: 'contain',
            borderRadius: 8
          }}
        />
        <div style={{ marginTop: 16, display: 'flex', gap: 16 }}>
          <button
            onClick={download}
            style={{
              padding: '8px 24px',
              background: 'rgba(255,255,255,0.2)',
              border: 'none',
              borderRadius: 999,
              color: 'white',
              cursor: 'pointer',
              backdropFilter: 'blur(10px)'
            }}
          >
            保存图片
          </button>
          <button
            onClick={onClose}
            style={{
              padding: '8px 24px',
              background: 'rgba(255,255,255,0.2)',
              border: 'none',
              borderRadius: 999,
              color: 'white',
              cursor: 'pointer',
              backdropFilter: 'blur(10px)'
            }}
          >
            关闭
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImageViewer;
