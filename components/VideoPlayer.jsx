export default function VideoPlayer({ url, title, provider = "embed" }) {
  if (!url) {
    return (
      <div className="video-placeholder">
        <strong>Video placeholder</strong>
        <p>Add your video URL or protected video ID in <code>lib/content.js</code>.</p>
      </div>
    );
  }

  const isMp4 = url.endsWith(".mp4");

  if (isMp4) {
    return (
      <div className="video-frame">
        <video
          controls
          controlsList="nodownload noplaybackrate"
          disablePictureInPicture
          className="html-video-player"
          preload="metadata"
          title={title}
        >
          <source src={url} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
    );
  }

  return (
    <div className="video-frame">
      <iframe
        src={url}
        title={title}
        allow={provider === "vdocipher" ? "encrypted-media; fullscreen" : "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"}
        allowFullScreen
      />
    </div>
  );
}
