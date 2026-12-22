import  { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { changeDayNight } from "../../store/slice/modeSlice";
import "./styles.scss";
import { Link } from "react-router-dom";
import useShortcut from "../../hooks/useShortcut";
import DarkLightSwitch from "../../components/DarkLightSwitch";
import { CONSTANTS } from "../../constants/constants";
import { RootState } from "../../store/store";

export interface IDarkLightSwitchProps {
  theme: string;
}

const Header = () => {
  const [fullscreen, setFullscreen] = useState(false);
  const daynight = useSelector((state: RootState) => state.mode);
  const dispatch = useDispatch();
  const { mode } = daynight;

  const { scene } = useSelector((state: RootState) => state.scene);
  // It is always night at the campsite
  const isCamping = scene === "camping";

  const daynightHandler = () => {
    if (!isCamping) dispatch(changeDayNight());
  };

  useShortcut(["d"], daynightHandler);

  const fullscreenHandler = () => {
    if (!fullscreen) {
      document.documentElement.requestFullscreen();
      setFullscreen(true);
    } else {
      document.exitFullscreen();
      setFullscreen(false);
    }
  };

  return (
    <nav className='wrap'>
      <Link to='/' className='logo'>
        <img src='/assets/icons/lofi-logo.gif' alt='' />
      </Link>
      <div className='nav-menu'></div>
      <div className='nav-menu'>
        <a
          target='_blank'
          rel='noreferrer'
          href={CONSTANTS.AUTHOR_GITHUB_LINK}
          aria-label='GitHub'
        >
          <i className='fab fa-github'></i>
          <span>GitHub</span>
        </a>
        <DarkLightSwitch
          theme={isCamping ? "night" : mode}
          onChange={daynightHandler}
          disabled={isCamping}
        />

        <button onClick={fullscreenHandler} className='fullscreen-btn'>
          <i className='fas fa-expand fa-lg'></i>
        </button>
      </div>
    </nav>
  );
};

export default Header;
