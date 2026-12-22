import {
  IconDefinition,
  faCampground,
  faHouse,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { changeScene, Scene } from './sceneSlice';
import { useAppDispatch, useAppSelector } from '@/store/store';
import styles from './ScenePicker.module.scss';

const scenes: { id: Scene; name: string; icon: IconDefinition }[] = [
  { id: 'room', name: 'Room', icon: faHouse },
  { id: 'camping', name: 'Camping', icon: faCampground },
];

const ScenePicker = () => {
  const dispatch = useAppDispatch();
  const { scene } = useAppSelector((state) => state.scene);

  return (
    <div className={styles.scenes}>
      {scenes.map(({ id, name, icon }) => (
        <button
          key={id}
          aria-pressed={scene === id}
          onClick={() => dispatch(changeScene(id))}
        >
          <FontAwesomeIcon icon={icon} />
          {name}
        </button>
      ))}
    </div>
  );
};

export default ScenePicker;
