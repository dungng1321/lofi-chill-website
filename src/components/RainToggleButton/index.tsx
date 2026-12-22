import { setRain } from "../../store/slice/rainSlice";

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

  return (
    <div className='wrapper'>
      <div className='button' onClick={rainButtonHandler}>
        <div className='icon'>
          <i className='fas fa-cloud-rain'></i>
        </div>
      </div>
    </div>
  );
};

export default RainToggleButton;
