"use client";
import { useState } from "react";

export default function Flag() {
  const [paused, setPaused] = useState(false);
  return <div className="support-art" data-paused={paused}>
    <svg viewBox="0 0 450 320" className="support-silk" aria-hidden="true">
      <defs>
        <linearGradient id="silk" x1="0" x2="1" y1=".1" y2=".35">
          <stop stopColor="#061120" stopOpacity=".4"/><stop offset=".18" stopColor="white" stopOpacity=".24"/>
          <stop offset=".4" stopColor="#071321" stopOpacity=".47"/><stop offset=".68" stopColor="white" stopOpacity=".26"/>
          <stop offset=".87" stopColor="#071321" stopOpacity=".39"/><stop offset="1" stopColor="white" stopOpacity=".08"/>
        </linearGradient>
        <pattern id="weave" width="3" height="3" patternUnits="userSpaceOnUse"><path d="M0 0h3M0 0v3" stroke="#fff" strokeWidth=".42" opacity=".27"/></pattern>
        <path id="cloth" d="M12 82C122 -8 222 144 438 51L438 210C222 303 122 151 12 241Z"/>
      </defs>
      <g transform="rotate(-7 225 160)">
        <use href="#cloth" fill="#b43b49"/>
        <path d="M12 82C122 -8 222 144 438 51V157C222 250 122 98 12 188Z" fill="#214d93"/>
        <path d="M12 82C122 -8 222 144 438 51V104C222 197 122 45 12 135Z" fill="#f3f1ea"/>
        <use href="#cloth" fill="url(#silk)"/><use href="#cloth" fill="url(#weave)"/>
      </g>
    </svg>
    <div className="support-rate"><strong>10<span>%</span></strong><p>Скидка на услуги<br/>по программе</p></div>
    <button className="motion-switch" type="button" aria-pressed={paused} onClick={()=>setPaused(!paused)}>{paused ? "Продолжить анимацию" : "Остановить анимацию"}</button>
  </div>;
}
