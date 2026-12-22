import { setRain } from "../../store/slice/rainSlice";

import useShortcut from "../../hooks/useShortcut";
import "./styles.scss";
import { RootState, useAppDispatch, useAppSelector } from "../../store/store";

const RainToggleButton = () => {
  const dispatch = useAppDispatch();
  const { rainValue } = useAppSelector((state: RootState) => state.rain);

  const rainButtonHandler = () => {
    dispatch(
      rainValue === 0
        ? setRain({ rainMode: "rain", rainValue: 30 })
        : setRain({ rainMode: "clear", rainValue: 0 })
    );
  };

  useShortcut(["r"], rainButtonHandler);

  return (
    <div className='wrapper'>
      <div className='button' title='Rain (R)' onClick={rainButtonHandler}>
        <div className='icon'>
          <i className='fas fa-cloud-rain'></i>
        </div>
      </div>
    </div>
  );
};

export default RainToggleButton;
