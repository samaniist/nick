import * as T from "three";
import {RoundedBoxGeometry} from "three/addons/geometries/RoundedBoxGeometry.js";
import type {Specialty} from "./catalog";

type Materials = Record<"glass"|"steel"|"obsidian"|"green"|"lime"|"black"|"frame"|"etched",T.Material>;

// Every object is built at the same physical scale as the store's rotating stand.
// Only the model for the current page is allocated. The studio owns disposal.
export function buildModel(kind:Specialty, parent:T.Group, materials:Materials) {
  const {glass,steel,obsidian,green,lime,black,frame,etched}=materials;
  const pi=Math.PI;
  const group=(x=0,y=0,z=0,root=parent)=>{
    const g=new T.Group(); root.add(g);g.position.set(x,y,z);return g;
  };
  const object=group(0,.27,0);
  const piece=(g:T.Group,geometry:T.BufferGeometry,material:T.Material,x=0,y=0,z=0)=>{
    const mesh=new T.Mesh(geometry,material);
    g.add(mesh);mesh.position.set(x,y,z);return mesh;
  };
  const box=(g:T.Group,m:T.Material,w:number,h:number,d:number,r:number,x:number,y:number,z:number)=>
    piece(g,new RoundedBoxGeometry(w,h,d,4,r),m,x,y,z);
  const disk=(g:T.Group,m:T.Material,r:number,depth:number,x:number,y:number,z:number)=>{
    const mesh=piece(g,new T.CylinderGeometry(r,r,depth,80),m,x,y,z);
    mesh.rotation.x=pi/2;return mesh;
  };
  const ring=(g:T.Group,m:T.Material,r:number,width:number,x:number,y:number,z:number,arc=2*pi)=>
    piece(g,new T.TorusGeometry(r,width,10,96,arc),m,x,y,z);
  const solid=(g:T.Group,m:T.Material,shape:T.Shape,z:number,depth:number,bevel=.028)=>{
    const geo=new T.ExtrudeGeometry(shape,{depth,bevelSize:bevel,bevelThickness:bevel,bevelSegments:4,curveSegments:26});
    return piece(g,geo,m,0,0,z);
  };
  const cut=(g:T.Group,m:T.Material,points:[number,number][],z:number,d:number,b=.025)=>{
    const shape=new T.Shape(points.map(([x,y])=>new T.Vector2(x,y)));
    shape.closePath();return solid(g,m,shape,z,d,b);
  };
  const fastener=(g:T.Group,x:number,y:number,z:number)=>{
    disk(g,frame,.058,.019,x,y,z);
    ring(g,steel,.052,.007,x,y,z+.01);
    box(g,black,.064,.012,.007,.003,x,y,z+.013).rotation.z=.62;
  };
  // Only mechanical details move independently of the turntable.
  let animate: ((t:number)=>void)|undefined;
  if(kind==="development"){
    box(object,obsidian,3.04,2.29,.29,.145,0,0,-.17);
    box(object,steel,3.055,2.31,.064,.032,0,0,-.031);
    box(object,glass,3.04,2.28,.2,.1,0,0,.088);
    box(object,obsidian,2.73,1.57,.14,.07,0,-.18,.16);
    box(object,black,2.59,1.44,.053,.026,0,-.18,.215);
    for(let i=0;i<3;i++) disk(object,[black,steel,lime][i],.057,.05,-1.16+i*.18,.81,.19);
    box(object,frame,1.21,.097,.04,.019,.61,.8,.2);
    box(object,lime,.55,.013,.009,.004,.39,.8,.222);
    const code=group(0,-.17,.251,object);
    for(const dir of [-1,1]){
      const chevron=cut(code,steel,[[.55,.44],[1.037,.048],[1.037,-.048],[.55,-.44],[.434,-.289],[.811,0],[.434,.289]],0,.104);
      chevron.scale.x=dir;
    }
    box(code,glass,.17,1.169,.144,.049,0,0,.054).rotation.z=-.348;
    box(code,lime,.044,1.065,.015,.007,0,0,.126).rotation.z=-.348;
    animate=t=>{code.position.z=.29+.044*Math.sin(t*1.52);};
  }else if(kind==="seo"){
    const globe=group(-.32,.19,-.22,object);
    piece(globe,new T.SphereGeometry(1.115,64,44),glass);
    const net=group(0,0,0,globe);
    for(let i=0;i<7;i++) ring(net,etched,1.119,.009,0,0,0).rotation.y=i*pi/7;
    for(let i=-3;i<=3;i++){
      const a=i*pi/8;
      ring(net,i===0?lime:etched,1.119*Math.cos(a),.008,0,1.119*Math.sin(a),0).rotation.x=pi/2;
    }
    globe.rotation.z=.29;
    const lens=group(.19,.12,1.008,object);
    ring(lens,steel,.767,.098,0,0,0);
    ring(lens,obsidian,.756,.086,0,0,-.094);
    ring(lens,frame,.679,.035,0,0,.015);
    ring(lens,lime,.65,.008,0,0,.025);
    ring(lens,lime,.593,.018,0,0,.041,1.05).rotation.z=1.608;
    const grip=group(0,0,0,lens);grip.rotation.z=.783;
    box(grip,steel,.18,.4,.18,.079,0,-.935,0);
    box(grip,obsidian,.31,.968,.31,.136,0,-1.44,0);
    for(const y of [-1.079,-1.76,-1.829])
      ring(grip,y===-1.76?green:steel,.151,.02,0,y,0).rotation.x=pi/2;
    animate=t=>{net.rotation.y=t*.21;lens.position.y=.12+.062*Math.sin(t*1.23);};
    object.scale.setScalar(.91);object.position.x=.15;
  }else if(kind==="speed-optimization"){
    const dial=group(0,0,0,object);
    disk(dial,obsidian,1.345,.506,0,0,-.076);
    ring(dial,steel,1.313,.058,0,0,-.289);
    ring(dial,green,1.333,.027,0,0,-.156);
    ring(dial,glass,1.231,.152,0,0,.148);
    ring(dial,steel,1.114,.035,0,0,.211);
    disk(dial,black,1.099,.044,0,0,.179);
    disk(dial,obsidian,1.01,.028,0,0,.204);
    const arc=pi*1.5;
    ring(dial,green,.951,.025,0,0,.241,arc).rotation.z=-pi/4;
    for(let i=0;i<=36;i++){
      const a=pi*1.25-i*arc/36;
      const major=i%3===0;
      const r=major?.778:.852;
      const tick=box(dial,i>26?green:steel,major?.2:.092,major?.049:.022,.048,.009,r*Math.cos(a),r*Math.sin(a),.246);
      tick.rotation.z=a;
    }
    const needle=group(0,0,.298,dial);
    cut(needle,lime,[[-.209,.09],[.867,.009],[.867,-.009],[-.209,-.09]],0,.054,.009);
    disk(dial,steel,.201,.18,0,0,.357);disk(dial,black,.159,.05,0,0,.463);
    ring(dial,green,.102,.018,0,0,.5);
    for(let i=-2;i<=2;i++)box(dial,i<2?green:frame,.085,.134,.033,.014,i*.12,-.627,.25);
    animate=t=>{needle.rotation.z=.62+.29*Math.sin(t*.97)+.04*Math.sin(t*3);};
  }else if(kind==="theme-customization"){
    box(object,obsidian,2.72,2.45,.31,.154,0,0,-.117);
    box(object,steel,2.7,2.43,.081,.04,0,0,.029);
    box(object,glass,2.68,2.408,.244,.122,0,0,.164);
    for(const x of [-1.11,1.11])for(const y of [-.965,.965])fastener(object,x,y,.285);
    const knobs=[-.405,.44,-.13].map((x,i)=>{
      const y=.625-.625*i;
      box(object,frame,2.095,.164,.104,.05,0,y,.291);
      box(object,black,2.052,.09,.024,.012,0,y,.343);
      box(object,green,1+x,.039,.017,.007,(x-1)*.5,y,.361);
      const g=group(x,y,.397,object);
      disk(g,obsidian,.222,.153,0,0,0);
      ring(g,steel,.195,.026,0,0,.075);
      disk(g,steel,.169,.045,0,0,.102);
      box(g,etched,.034,.17,.012,.006,0,0,.126);
      return g;
    });
    animate=t=>{knobs[1].position.x=.44+.157*Math.sin(t*1.21);};
  }else if(kind==="product-import"){
    // Two staggered sheets and a milled receiving tray.
    box(object,frame,2.033,2.383,.14,.067,-.23,.192,-.313).rotation.z=.112;
    box(object,steel,2.034,2.406,.105,.052,-.066,.136,-.139).rotation.z=.043;
    box(object,glass,2.012,2.389,.185,.092,.063,.071,.022);
    for(let i=0;i<4;i++){
      const h=.125;
      box(object,obsidian,.14,h,.045,.02,-.64,.946-i*.307,.121);
      box(object,i?etched:steel,i===3?.588:1.027,h*.69,.046,.023,i===3?-.162:.057,.946-i*.307,.121);
    }
    box(object,obsidian,2.784,.391,.919,.144,.014,-1.101,-.044);
    box(object,lime,1.23,.028,.02,.009,-.482,-1.1,.421);
    for(let i=0;i<3;i++) disk(object,i===0?green:steel,.046,.028,.747+i*.155,-1.096,.415);
    const arrow=group(.71,-.152,.409,object);
    cut(arrow,steel,[[-.208,.721],[.208,.721],[.208,-.035],[.603,-.035],[0,-.703],[-.603,-.035],[-.208,-.035]],0,.135);
    animate=t=>{arrow.position.y=.05+.118*Math.sin(t*1.86);};
  }else if(kind==="conversion-optimization"){
    const heights=[.824,1.505,2.319];
    heights.forEach((h,i)=>{
      const x=(i-1)*.947;
      box(object,glass,.771,h,.775,.109,x,-1.22+h/2,-.12);
      box(object,steel,.70,.074,.701,.036,x,-1.195+h,-.12);
      box(object,frame,.766,.146,.769,.071,x,-1.212,-.12);
      box(object,lime,.441,.025,.023,.011,x,-1.21,.27);
    });
    const arrow=group(0,0,.456,object);
    cut(arrow,steel,[[-1.42,.022],[-.598,.824],[.081,.455],[.807,1.214],[.431,1.249],[1.357,1.486],[1.19,.551],[1.074,.96],[.137,.034],[-.539,.396],[-1.202,-.241]],0,.127,.021);
    animate=t=>{arrow.position.y=.062*Math.sin(t*1.46);};
  }else{
    const shield=new T.Shape();
    shield.moveTo(0,1.38);shield.quadraticCurveTo(.649,1.071,1.236,.947);
    shield.bezierCurveTo(1.28,-.38,1.097,-.89,0,-1.398);
    shield.bezierCurveTo(-1.097,-.89,-1.28,-.38,-1.236,.947);
    shield.quadraticCurveTo(-.649,1.071,0,1.38);
    solid(object,frame,shield,-.334,.29,.075);
    solid(object,steel,shield,-.024,.071,.041);
    solid(object,glass,shield,.08,.157,.068).scale.set(.9,.9,1);
    const check=group(0,.04,.312,object);
    cut(check,steel,[[-.672,-.026],[-.475,.171],[-.173,-.147],[.518,.561],[.717,.361],[-.175,-.536]],0,.143,.036);
    for(const x of [-.92,.92])fastener(object,x,.667,.309);
    animate=t=>{check.position.z=.367+.046*Math.sin(t*1.4);};
  }
  return animate;
}
