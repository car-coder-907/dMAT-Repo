export default function VideoPlayer({ url, title }) {
  if (!url) {
    return (
      <div className="video-placeholder">
        <strong>Video placeholder</strong>
        <p>Add your video embed URL in <code>lib/content.js</code>.</p>
      </div>
    );
  }

  return (
    <div className="video-frame">
      <iframe
        src={url}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
      />
    </div>
  );
}
