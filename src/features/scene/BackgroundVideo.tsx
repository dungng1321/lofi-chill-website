import { useState } from 'react';
import Rain from './Rain';
import { useAppSelector } from '@/store/store';
import styles from './BackgroundVideo.module.scss';

const videos = {
  'night-clear': '/assets/video/Night-clear.mp4',
  'night-rain': '/assets/video/Night-rainny.mp4',
  'day-clear': '/assets/video/Day-sunny.mp4',
  'day-rain': '/assets/video/Day-rainny.mp4',
  camping: '/assets/video/truckCampBackground.mp4',
};

type VideoId = keyof typeof videos;

const BackgroundVideo = () => {
  const { mode } = useAppSelector((state) => state.mode);
  const { volume: rainVolume } = useAppSelector((state) => state.rain);
  const { scene } = useAppSelector((state) => state.scene);

  // The camping scene has a single video, the room has one per combination
  const current: VideoId =
    scene === 'camping'
      ? scene
      : `${mode}-${rainVolume > 0 ? 'rain' : 'clear'}`;

  // Videos are only downloaded once needed, then kept for the next time.
  // The previous one stays visible until the new one can play.
  const [ready, setReady] = useState<VideoId[]>([]);
  const [visible, setVisible] = useState(current);
  if (visible !== current && ready.includes(current)) setVisible(current);

  const mounted = (Object.keys(videos) as VideoId[]).filter(
    (id) => id === current || id === visible || ready.includes(id)
  );

  return (
    <>
      {mounted.map((id) => (
        <video
          key={id}
          data-visible={id === visible}
          className={id === visible ? styles.visible : styles.hidden}
          src={videos[id]}
          onCanPlay={() =>
            setReady((ids) => (ids.includes(id) ? ids : [...ids, id]))
          }
          autoPlay
          loop
          muted
          playsInline
        />
      ))}
      {visible === 'camping' && rainVolume > 0 && (
        <Rain intensity={rainVolume} />
      )}
    </>
  );
};

export default BackgroundVideo;
