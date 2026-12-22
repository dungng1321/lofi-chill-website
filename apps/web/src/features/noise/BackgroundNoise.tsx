import { useEffect, useRef } from 'react';
import { noises, RAIN_SRC } from './noises';
import { useAppSelector } from '@/store/store';

export interface INoiseAudioProps {
  src: string;
  volume: number;
}

const NoiseAudio = ({ src, volume }: INoiseAudioProps) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const isOn = volume > 0;

  useEffect(() => {
    audioRef.current!.volume = volume / 100;
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current!;
    if (!isOn) {
      audio.pause();
      return;
    }

    const play = () => {
      audio.play().catch(() => {});
    };
    play();
    // Browsers block sound until the user interacts with the page, which
    // happens when a remembered noise starts on load: retry on interaction
    window.addEventListener('click', play);
    window.addEventListener('keydown', play);
    return () => {
      window.removeEventListener('click', play);
      window.removeEventListener('keydown', play);
    };
  }, [isOn]);

  return <audio loop preload='none' src={src} ref={audioRef} />;
};

// Always mounted, so noises keep playing when the Mood panel is closed
const BackgroundNoise = () => {
  const { volumes } = useAppSelector((state) => state.noise);
  const { volume: rainVolume } = useAppSelector((state) => state.rain);

  return (
    <>
      <NoiseAudio src={RAIN_SRC} volume={rainVolume} />
      {noises.map(({ id, src }) => (
        <NoiseAudio key={id} src={src} volume={volumes[id] || 0} />
      ))}
    </>
  );
};

export default BackgroundNoise;
