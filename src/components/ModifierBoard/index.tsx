import { useState } from "react";
import { useAppSelector, useAppDispatch } from "../../store/store";

import "./styles.scss";
import Stack from "@mui/material/Stack";
import Slider from "@mui/material/Slider";
import { changeMoodStatus } from "../../store/slice/moodSlice";

import { setRain } from "../../store/slice/rainSlice";
import { changeNoiseVolume } from "../../store/slice/noiseSlice";
import { noises } from "../../data/noiseData";
import BackgroundNoise from "../BackgroundNoise";
import NoiseMixes from "../NoiseMixes";
import ScenePicker from "../ScenePicker";
import FocusClock from "../FocusClock";
import useIdle from "../../hooks/useIdle";
import useShortcut from "../../hooks/useShortcut";
import { toggleFocusMode } from "../../store/slice/focusModeSlice";
import { changeVolume } from "../../store/slice/changeVolumeSlice";
import CountDownTimer from "../CountDownTimer";
import Pomodoro from "../Pomodoro";
import usePomodoro from "../../hooks/usePomodoro";
import TodoList from "../TodoList";
import { IModifierBoardProps } from "../../types/interface";
import { RootState } from "../../store/store";

const moods = [
  { id: "sleep", name: "Sleep", icon: "fa-moon" },
  { id: "jazzy", name: "Jazzy", icon: "fa-guitar" },
  { id: "chill", name: "Chill", icon: "fa-coffee" },
];

const ModifierBoard = ({
  seconds,
  minutes,
  hours,
  isRunning,
  pause,
  resume,
  setTimerHandler,
  setTimerStart,
  timerStart,
}: IModifierBoardProps) => {
  const dispatch = useAppDispatch();
  const moodData = useAppSelector((state: RootState) => state.mood);
  const rainData = useAppSelector((state: RootState) => state.rain);
  const volumeData = useAppSelector((state: RootState) => state.volume);
  const { volumes } = useAppSelector((state: RootState) => state.noise);

  const { rainValue } = rainData;
  const { moodMode } = moodData;
  const { volumeValue } = volumeData;

  const [openMood, setOpenMood] = useState<boolean>(false);
  const [openFocus, setOpenFocus] = useState<boolean>(false);
  const [timerTab, setTimerTab] = useState<"pomodoro" | "custom">("pomodoro");
  // Lives here so it keeps running when the Focus panel is closed
  const pomodoro = usePomodoro();

  const { enabled } = useAppSelector((state: RootState) => state.focusMode);
  const isIdle = useIdle(enabled);
  useShortcut(["f"], () => dispatch(toggleFocusMode()));

  const focusClock = () => {
    if (pomodoro.isRunning) {
      return (
        <FocusClock
          secondsLeft={pomodoro.secondsLeft}
          label={pomodoro.phase === "focus" ? "Time to focus" : "Take a break"}
        />
      );
    }
    if (timerStart && isRunning) {
      return (
        <FocusClock secondsLeft={hours * 3600 + minutes * 60 + seconds} />
      );
    }
    return <FocusClock />;
  };

  const rainSliderHandler = (_: Event, value: number | number[]) => {
    dispatch(
      setRain({
        rainMode: (value as number) > 0 ? "rain" : "clear",
        rainValue: value,
      })
    );
  };

  const openFocusHandler = () => {
    setOpenFocus(!openFocus);
    setOpenMood(false);
  };

  const openMoodHandler = () => {
    setOpenMood(!openMood);
    setOpenFocus(false);
  };

  const changeVolumeHandler = (_: Event, value: number | number[]) => {
    dispatch(changeVolume(value as number));
  };

  return (
    <>
      <BackgroundNoise />
      {isIdle && focusClock()}
      <div
        className={
          `modifier ` + (openMood && "mood ") + (openFocus && " focus ")
        }
      >
        <div className='modifier__icon'>
          <div className={`icon ` + (openMood && "active")}>
            <i onClick={openMoodHandler} className='fas fa-sliders-h fa-2x'></i>
          </div>
        </div>
        <div className='modifier__icon'>
          <div className={"icon " + (openFocus && "active")}>
            <i
              onClick={openFocusHandler}
              className='fas fa-book-reader fa-2x'
            ></i>
          </div>
        </div>
      </div>
      {openMood && (
        <div className='modifierBox'>
          <h4>Mood</h4>
          <div className='options'>
            {moods.map(({ id, name, icon }) => (
              <button
                key={id}
                aria-pressed={moodMode === id}
                onClick={() => dispatch(changeMoodStatus(id))}
                className={`item ${moodMode === id ? "active" : ""}`}
              >
                <i className={`fas ${icon} fa-2x`}></i>
                <span>{name}</span>
              </button>
            ))}
          </div>
          <div className='volume'>
            <Stack
              spacing={2}
              direction='row'
              sx={{ mb: 1 }}
              alignItems='center'
            >
              <i className='fas fa-volume-down fa-lg'></i>
              <Slider
                className='volume-slider'
                aria-label='Volume'
                value={volumeValue}
                onChange={changeVolumeHandler}
              />
              <i className='fas fa-volume-up fa-lg'></i>
            </Stack>
          </div>
          <h5>Scene</h5>
          <ScenePicker />
          <h5>Background Noise</h5>
          <NoiseMixes />
          <div className='backgroundNoise'>
            <div className='noise-option'>
              <p>City rain</p>
              <Slider
                className='slider'
                aria-label='City rain'
                value={rainValue}
                onChange={rainSliderHandler}
              />
            </div>
            {noises.map(({ id, name }) => (
              <div className='noise-option' key={id}>
                <p>{name}</p>
                <Slider
                  className='slider'
                  aria-label={name}
                  value={volumes[id] || 0}
                  onChange={(_, value) =>
                    dispatch(changeNoiseVolume({ id, value: value as number }))
                  }
                />
              </div>
            ))}
          </div>
        </div>
      )}
      {openFocus && (
        <div className='modifierBox'>
          <h4>Focus Mode</h4>
          <div className='timerTabs'>
            <button
              aria-pressed={timerTab === "pomodoro"}
              onClick={() => setTimerTab("pomodoro")}
            >
              Pomodoro
            </button>
            <button
              aria-pressed={timerTab === "custom"}
              onClick={() => setTimerTab("custom")}
            >
              Custom timer
            </button>
          </div>
          {timerTab === "pomodoro" ? (
            <Pomodoro {...pomodoro} />
          ) : (
            <CountDownTimer
              seconds={seconds}
              minutes={minutes}
              hours={hours}
              isRunning={isRunning}
              pause={pause}
              resume={resume}
              setTimerHandler={setTimerHandler}
              setTimerStart={setTimerStart}
              timerStart={timerStart}
            />
          )}
          <label className='focusSwitch'>
            <input
              type='checkbox'
              checked={enabled}
              onChange={() => dispatch(toggleFocusMode())}
            />
            Hide controls when idle (F)
          </label>
          <h4>To do list</h4>
          <TodoList />
        </div>
      )}
    </>
  );
};

export default ModifierBoard;
