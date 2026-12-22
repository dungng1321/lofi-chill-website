import { FormEvent, useState } from 'react';
import { faXmark } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { defaultMixes, IMix, noises, RAIN_ID } from './noises';
import { removeMix, saveMix } from './mixSlice';
import { setNoiseVolumes } from './noiseSlice';
import { changeRainVolume } from '@/features/scene/rainSlice';
import { useAppDispatch, useAppSelector } from '@/store/store';
import './NoiseMixes.scss';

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
    <div className='mixes'>
      <div className='mixes__list'>
        <button
          className='mixes__button'
          aria-pressed={isSilent}
          onClick={() => applyMix({})}
        >
          All off
        </button>
        {defaultMixes.map((mix) => (
          <button
            key={mix.name}
            className='mixes__button'
            aria-pressed={isPlaying(mix)}
            onClick={() => applyMix(mix.volumes)}
          >
            {mix.name}
          </button>
        ))}
        {saved.map((mix) => (
          <span key={mix.name} className='mixes__saved'>
            <button
              className='mixes__button'
              aria-pressed={isPlaying(mix)}
              onClick={() => applyMix(mix.volumes)}
            >
              {mix.name}
            </button>
            <button
              className='mixes__remove'
              aria-label={`Delete mix ${mix.name}`}
              onClick={() => dispatch(removeMix(mix.name))}
            >
              <FontAwesomeIcon icon={faXmark} />
            </button>
          </span>
        ))}
      </div>
      {!isSilent && (
        <form className='mixes__form' onSubmit={submitHandler}>
          <input
            type='text'
            aria-label='Mix name'
            placeholder='Name this mix'
            maxLength={20}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button className='mixes__button' type='submit'>
            Save
          </button>
        </form>
      )}
    </div>
  );
};

export default NoiseMixes;
