import { useState, useEffect } from "react";

function VideoProgress({ videoRef }) {
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (!videoRef?.current) return;

    const video = videoRef.current;

    const updateTime = () => setCurrentTime(video.currentTime);
    const setVideoDuration = () => setDuration(video.duration);

    video.addEventListener("timeupdate", updateTime);
    video.addEventListener("loadedmetadata", setVideoDuration);

    return () => {
      video.removeEventListener("timeupdate", updateTime);
      video.removeEventListener("loadedmetadata", setVideoDuration);
    };
  }, [videoRef]);

  const progress = duration
    ? Math.floor((currentTime / duration) * 100)
    : 0;

  return (
    <div style={{ marginTop: "10px" }}>
      <p>📺 Progress: {progress}%</p>

      <progress value={currentTime} max={duration} style={{ width: "100%" }} />

      <p>
        ⏱️ {Math.floor(currentTime)}s / {Math.floor(duration)}s
      </p>
    </div>
  );
}

export default VideoProgress;
