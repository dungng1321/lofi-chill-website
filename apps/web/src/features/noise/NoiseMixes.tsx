import { FormEvent, useState } from 'react';
import { faXmark } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { defaultMixes, IMix, noises, RAIN_ID } from './noises';
import { removeMix, saveMix } from './mixSlice';
import { setNoiseVolumes } from './noiseSlice';
import { changeRainVolume } from '@/features/scene/rainSlice';
import Tip from '@/components/Tip';
import { useAppDispatch, useAppSelector } from '@/store/store';
import styles from './NoiseMixes.module.scss';

const allIds = [RAIN_ID, ...noises.map(({ id }) => id)];

const NoiseMixes = () => {
  const dispatch = useAppDispatch();
  const { volumes } = useAppSelector((state) => state.noise);
  const { volume: rainVolume } = useAppSelector((state) => state.rain);
  const { saved } = useAppSelector((state) => state.mix);
  const [name, setName] = useState('');

  const current: IMix['volumes'] = { ...volumes, [RAIN_ID]: rainVolume };
  const isPlaying = (mix: IMix) =>
    allIds.every((id) => (current[id] || 0) === (mix.volumes[id] || 0));
  const isSilent = isPlaying({ name: '', volumes: {} });

  const applyMix = (mix: IMix['volumes']) => {
    const { [RAIN_ID]: rain = 0, ...others } = mix;
    dispatch(setNoiseVolumes(others));
    dispatch(changeRainVolume(rain));
  };

  const submitHandler = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    dispatch(saveMix({ name: name.trim(), volumes: current }));
    setName('');
  };

  return (
    <div className={styles.mixes}>
      <div className={styles.list}>
        <button
          className={styles.button}
          aria-pressed={isSilent}
          onClick={() => applyMix({})}
        >
          All off
        </button>
        {defaultMixes.map((mix) => (
          <button
            key={mix.name}
            className={styles.button}
            aria-pressed={isPlaying(mix)}
            onClick={() => applyMix(mix.volumes)}
          >
            {mix.name}
          </button>
        ))}
        {saved.map((mix) => (
          <span key={mix.name} className={styles.saved}>
            <button
              className={styles.button}
              aria-pressed={isPlaying(mix)}
              onClick={() => applyMix(mix.volumes)}
            >
              {mix.name}
            </button>
            <Tip text='Delete mix'>
              <button
                className={styles.remove}
                aria-label={`Delete mix ${mix.name}`}
                onClick={() => dispatch(removeMix(mix.name))}
              >
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </Tip>
          </span>
        ))}
      </div>
      {!isSilent && (
        <form className={styles.form} onSubmit={submitHandler}>
          <input
            type='text'
            aria-label='Mix name'
            placeholder='Name this mix'
            maxLength={20}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button className={styles.button} type='submit'>
            Save
          </button>
        </form>
      )}
    </div>
  );
};

export default NoiseMixes;
