import { changeScene, Scene } from '../../store/slice/sceneSlice';
import { RootState, useAppDispatch, useAppSelector } from '../../store/store';
import './styles.scss';

const scenes: { id: Scene; name: string; icon: string }[] = [
  { id: 'room', name: 'Room', icon: 'fa-home' },
  { id: 'camping', name: 'Camping', icon: 'fa-campground' },
];

const ScenePicker = () => {
  const dispatch = useAppDispatch();
  const { scene } = useAppSelector((state: RootState) => state.scene);

  return (
    <div className='scenes'>
      {scenes.map(({ id, name, icon }) => (
        <button
          key={id}
          aria-pressed={scene === id}
          onClick={() => dispatch(changeScene(id))}
        >
          <i className={`fas ${icon}`}></i>
          {name}
        </button>
      ))}
    </div>
  );
};

export default ScenePicker;
