type Video = { url: string; label?: string };

type Props = {
  title: string;
  youtubeUrl?: string;
  youtubeLabel?: string;
  youtubeVideos?: Video[];
};

function getYouTubeId(url: string) {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\\./, "");
    let id = "";
    if (host === "youtu.be") id = parsed.pathname.slice(1);
    else if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      if (parsed.pathname === "/watch") id = parsed.searchParams.get("v") || "";
      else if (parsed.pathname.startsWith("/embed/") || parsed.pathname.startsWith("/shorts/")) id = parsed.pathname.split("/")[2] || "";
    }
    return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}

export function YouTubeFeature({ title, youtubeUrl = "", youtubeLabel = "", youtubeVideos = [] }: Props) {
  const videos = youtubeVideos.length ? youtubeVideos : (youtubeUrl ? [{ url: youtubeUrl, label: youtubeLabel }] : []);
  return (
    <section className="video-feature" aria-label="Featured YouTube videos">
      <div className="tag">Featured videos · YouTube</div>
      <h3>Watch related videos for {title}</h3>
      {videos.length ? videos.map((video, index) => {
        const videoId = getYouTubeId(video.url);
        return (
          <div className="video-entry" key={`${video.url}-${index}`}>
            <h4>{video.label || `${title} — Featured video ${index + 1}`}</h4>
            {videoId ? (
              <div className="video-frame">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${videoId}`}
                  title={video.label || `${title} — Japan Green Tea Time featured video ${index + 1}`}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="video-placeholder">
                <strong>Video link needs checking</strong>
                <p>Please check this YouTube URL.</p>
              </div>
            )}
          </div>
        );
      }) : (
        <div className="video-placeholder">
          <span className="video-play" aria-hidden="true">▶</span>
          <strong>Video slot ready</strong>
          <p>The selected Japanese music video or commercial will appear here.</p>
          <small>Add its YouTube URL to this day’s <code>youtubeUrl</code> field in <code>data/site.ts</code>.</small>
        </div>
      )}
    </section>
  );
}
