import { type CSSProperties } from "react";
import { SERVICES, servicesDE, type Service } from "./growth-simulator-data";

export default function GrowthEngine({de,ready,step,focus,signal}:{de:boolean;ready:boolean;step:number;focus:Service[];signal:string}){
  return <div className="axial" aria-hidden="true" style={{"--speed":(23-step*4-focus.length*.5)+"s","--power":.34+step*.16} as CSSProperties}>
    <svg viewBox="250 0 550 450" fill="none">
      {ready && <image href="/media/axial-drive.webp" width="800" height="450"/>}
      <defs>
        <linearGradient id="ax-steel" x2="1" y2=".18">
          <stop stopColor="#0d1113"/><stop offset=".45" stopColor="#66686a"/>
          <stop offset=".92" stopColor="#c9cbca"/><stop offset="1" stopColor="#faffff"/>
        </linearGradient>
        <radialGradient id="ax-energy"><stop stopColor="white"/><stop offset=".18" stopColor="#8cddff"/><stop offset="1" stopColor="#67ccff" stopOpacity="0"/></radialGradient>
      </defs>
      <g transform="translate(399 242) rotate(-8) scale(.675 1)">
        <circle r="87" stroke="#101214" strokeWidth="32"/>
        <g className="ax-rotor">
          {Array.from({length:28},(_,i)=><path key={i} transform={`rotate(${i*360/28})`} d="M-6 -71Q-7 -91 0 -103L21 -101Q9 -92 8 -70Z" fill="url(#ax-steel)"/>)}
        </g>
        <circle r="104" stroke="#dee8e9" strokeOpacity=".5"/>
        <circle r="70" stroke="#252627" strokeWidth="2"/>
      </g>
      <g className="ax-current">
        <ellipse cx="516" cy="222" rx="74" ry="96" transform="rotate(-10 516 222)" stroke="#bcefff" strokeWidth="2.5" strokeDasharray="36 190"/>
        <circle cx="522" cy="222" r="20" fill="url(#ax-energy)"/>
      </g>
      <g key={signal} className="ax-routes">
        {focus.map((service,i)=><g key={service} style={{animationDelay:i*.13+"s"}}>
          <path d={["M403 121V83L375 55H287","M658 98V72L685 45H762","M621 306V347L651 377H751"][i]} stroke="#a9ddeb" strokeWidth=".8"/>
          <circle cx={[403,658,621][i]} cy={[121,98,306][i]} r="3" fill="#dcf8ff"/>
          <text x={[287,762,751][i]} y={[46,36,368][i]} fill="#bdeaff" textAnchor={i?"end":"start"}>{(de ? servicesDE : SERVICES)[service].short}</text>
        </g>)}
      </g>
    </svg>
  </div>;
}
