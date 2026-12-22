import { useAppSelector } from '@/store/store';
import './BackgroundVideo.scss';

const roomVideos = {
  'night-clear': '/assets/video/Night-clear.mp4',
  'night-rain': '/assets/video/Night-rainny.mp4',
  'day-clear': '/assets/video/Day-sunny.mp4',
  'day-rain': '/assets/video/Day-rainny.mp4',
};

const BackgroundVideo = () => {
  const { mode } = useAppSelector((state) => state.mode);
  const { volume: rainVolume } = useAppSelector((state) => state.rain);
  const { scene } = useAppSelector((state) => state.scene);

  // The camping scene has a single video, the room has one per combination
  const current =
    scene === 'camping' ? scene : `${mode}-${rainVolume > 0 ? 'rain' : 'clear'}`;

  return (
    <>
      {Object.entries(roomVideos).map(([id, src]) => (
        <video
          key={id}
          className={id === current ? 'videoIn' : 'videoOut'}
          autoPlay
          loop
          muted
          playsInline
        >
          <source src={src} type='video/mp4' />
        </video>
      ))}
      {/* Only downloaded when chosen */}
      {scene === 'camping' && (
        <video className='videoIn videoFadeIn' autoPlay loop muted playsInline>
          <source
            src='/assets/video/truckCampBackground.mp4'
            type='video/mp4'
          />
        </video>
      )}
    </>
  );
};

export default BackgroundVideo;
