import { useAppDispatch, useAppSelector } from '@/store/store';
import { toggleDayNight } from './modeSlice';
import { changeRainVolume } from './rainSlice';

const useSceneControls = () => {
  const dispatch = useAppDispatch();
  const { mode } = useAppSelector((state) => state.mode);
  const { scene } = useAppSelector((state) => state.scene);
  const { volume } = useAppSelector((state) => state.rain);
  // It is always night at the campsite
  const isAlwaysNight = scene === 'camping';
  const isRaining = volume > 0;

  return {
    isAlwaysNight,
    isNight: isAlwaysNight || mode === 'night',
    isRaining,
    toggleNight: () => {
      if (!isAlwaysNight) dispatch(toggleDayNight());
    },
    toggleRain: () => {
      dispatch(changeRainVolume(isRaining ? 0 : 30));
    },
  };
};

export default useSceneControls;
