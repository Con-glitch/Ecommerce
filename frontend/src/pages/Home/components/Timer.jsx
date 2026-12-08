import React, { useState, useEffect } from "react";

const Timer = () => {
  const [countDown, setCountDown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const now = new Date();

  const targetDate = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 10,
    now.getHours(),
    now.getMinutes(),
    now.getSeconds()
  ).getTime();

  const calculateRemainingTime = () => {
    const present = new Date().getTime();
    const remainingTime = targetDate - present;
    if (remainingTime <= 0) {
      setCountDown({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
      });
    } else {
      setCountDown({
        days: Math.floor(remainingTime / (1000 * 60 * 60 * 24)),
        hours: Math.floor((remainingTime / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((remainingTime / (1000 * 60)) % 60),
        seconds: Math.floor((remainingTime / 1000) % 60),
      });
    }
  };

  useEffect(() => {
    calculateRemainingTime();
    const intervalId = setInterval(() => {
      calculateRemainingTime();
    }, 1000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <ul className="text-[#DB4444] flex justify-center md:justify-start items-center gap-3 mt-7 md:mt-0 font-bold">
      <li className="text-black flex flex-col items-center justify-between">
        <p>Days</p>
        <h2 className="text-2xl md:text-4xl">{countDown.days}</h2>
      </li>
      :
      <li className="text-black flex flex-col items-center justify-between">
        <p>Hours</p>
        <h2 className="text-2xl md:text-4xl">{countDown.hours}</h2>
      </li>
      :
      <li className="text-black flex flex-col items-center justify-between">
        <p>Minutes</p>
        <h2 className="text-2xl md:text-4xl">{countDown.minutes}</h2>
      </li>
      :
      <li className="text-black flex flex-col items-center justify-between">
        <p>Seconds</p>
        <h2 className="text-2xl md:text-4xl">{countDown.seconds}</h2>
      </li>
    </ul>
  );
};

export default Timer;
