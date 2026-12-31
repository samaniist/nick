import * as T from "three";
import type {Specialty} from "./specialties/catalog";
import {buildModel} from "./specialties/models";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

// A small analytic studio. Light cards are sampled in reflection space instead of
// fetching an HDR map or running a separate bloom pass on every frame.
const vertexShader = `
varying vec3 vNormal, vEye, vObject;
void main(){
  vec4 p=modelViewMatrix*vec4(position,1.);
  vNormal=normalMatrix*normal;
  vEye=-p.xyz;
  vObject=position;
  gl_Position=projectionMatrix*p;
}`;
const fragmentShader = `
varying vec3 vNormal, vEye, vObject;
uniform vec3 ink;
uniform float style;
float beam(float p,float w){return exp(-abs(p)/w);}
void main(){
  vec3 n=normalize(vNormal), v=normalize(vEye);
  vec3 p=vObject;
  float nv=clamp(dot(n,v),0.,1.);
  vec3 r=reflect(-v,n);
  float edge=pow(1.-nv,3.);
  vec3 jade=vec3(.32,1.,.61);
  float x=r.x+r.y*.32;
  float key=beam(x+.66,.13)+.6*beam(r.y-.67,.08)+.6*beam(x-.92,.04);
  float strip=beam(x+.48,.012)+beam(r.y+.58,.012)+beam(x-.88,.021);
  float sheen=pow(max(0.,dot(r,normalize(vec3(.32,.68,.81)))),9.);
  vec3 c=ink*(.16+.2*n.y+.3*n.z)+jade*(key*.25+edge*.32)+vec3(.72,.91,.94)*strip*.7+vec3(.7,.82,.86)*sheen*.36;
  if(style==1.){
    // Green crystal body: broad reflected cards, dark absorption through
    // the thicker centre, bright refracted seams at the edges and base.
    float yy=p.y+.95;
    float xx=p.x/(1.-.065*p.y);
    float sweep=xx+.49*yy-.19*r.x+.11*r.y;
    float side=pow(abs(n.x),1.6);
    float wave=.09*sin(p.x*3.+yy*.55);
    float rail=beam(1.22-abs(xx),.042)+beam(yy,.09)+beam(yy-1.94,.04);
    float glow=beam(sweep+.73+wave,.44)+.48*beam(sweep-2.14,.6);
    float soft=beam(sweep+.54,.11)+beam(sweep-.3,.5)*.24;
    float wall=beam(x+.91,.34);
    float fade=smoothstep(-1.,1.,p.y);
    c=vec3(.002,.021,.012)+vec3(.009,.17,.061)*(.64+fade*.33+.51*sin(yy*2.7+xx*1.7)+.4*r.x);
    c+=vec3(.07,.53,.23)*glow+vec3(.38,.91,.58)*soft*.5;
    c+=vec3(.19,.62,.31)*beam(xx-.88+.15*yy,.14)*.48;
    c+=vec3(.14,.41,.19)*wall*.56+vec3(.08,.38,.16)*sheen;
    c*=1.-side*.79;
    c*=vec3(.48,.84,.83)*(.52+.48*smoothstep(-.4,.85,p.y-.1*p.x));
    c+=vec3(.0,.13,.04)*beam(sweep-.64,.51);
    // Keep the side planes dark for contrast against the backlight.
    float border=rail*(1.-.84*side);
    c+=vec3(.49,1.,.75)*beam(sweep+.035,.027)*.19;
    c+=jade*(border*.49+edge*.56)+vec3(.79,1.,.91)*(strip*.82+key*.072);
    c+=vec3(.008,.016,.012)*(fract(sin(dot(gl_FragCoord.xy,vec2(12.99,91.13)))*718.42)-.5);
  } else if(style==2.){
    float facing=smoothstep(.04,.92,n.z);
    c=mix(vec3(.03,.09,.08),vec3(.69,.85,.77)+.31*p.y+.22*r.y,facing);
    c+=vec3(.98,1.,.96)*(.44*key+strip+edge*.46+.23*beam(x+.76,.07)+.6*sheen);
    c+=jade*.18*beam(r.y+.72,.075);
  } else if(style==3.){
    c=ink*(.24+.24*nv+key*.22)+vec3(.3,.46,.39)*(edge*.65+strip*.9)+key*.11;
    c+=jade*.12*beam(r.y+.9,.12);
    if(n.y>.9){
      float radius=length(p.xy);
      c*=.14+.52*smoothstep(.15,1.42,radius);
      c+=jade*.065*beam(radius-1.32,.08);
    }
  }
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
}`;

const pi = Math.PI;
function finish(style:number, rgb:number) {
  return new T.ShaderMaterial({vertexShader,fragmentShader,uniforms:{style:{value:style},ink:{value:new T.Color(rgb)}}});
}

export function mountScene(canvas:HTMLCanvasElement, reduced:MediaQueryList, initial:number, onReady:()=>void, specialty?:Specialty) {
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:"low-power"});
  const scene=new T.Scene(), camera=new T.PerspectiveCamera(29,1,.1,45);
  const stack=new T.Group(), rotor=new T.Group(), base=new T.Group();
  scene.add(stack); stack.add(rotor,base);
  const steel=finish(2,0xffffff), glass=finish(1,0x33ff96), obsidian=finish(3,0x122420), frame=finish(0,0x627674);
  const lime=new T.MeshBasicMaterial({color:0xabffd3});
  const green=new T.MeshBasicMaterial({color:0x45e795});
  const black=new T.MeshBasicMaterial({color:0x020909});
  const etched=new T.MeshBasicMaterial({color:0x337363});
  function add(parent:T.Object3D,g:T.BufferGeometry,m:T.Material,x=0,y=0,z=0){
    const object=new T.Mesh(g,m);
    object.position.set(x,y,z);parent.add(object);return object;
  }
  function box(parent:T.Object3D,m:T.Material,w:number,h:number,d:number,r:number,x=0,y=0,z=0){
    return add(parent,new RoundedBoxGeometry(w,h,d,3,r),m,x,y,z);
  }
  function wire(parent:T.Object3D,m:T.Material,points:number[][],radius:number,closed=false){
    const path=new T.CatmullRomCurve3(points.map(([x,y,z])=>new T.Vector3(x,y,z)),closed);
    return add(parent,new T.TubeGeometry(path,Math.max(32,points.length*6),radius,10,closed),m);
  }
  // Rounded circuit boards, machined aluminium core and illuminated gaskets.
  function board(w:number,h:number,r:number,m:T.Material,parent:T.Object3D,y:number){
    const d=w/2, a=d-r;
    const s=new T.Shape();
    s.moveTo(-a,-d);s.lineTo(a,-d);s.quadraticCurveTo(d,-d,d,-a);s.lineTo(d,a);s.quadraticCurveTo(d,d,a,d);
    s.lineTo(-a,d);s.quadraticCurveTo(-d,d,-d,a);s.lineTo(-d,-a);s.quadraticCurveTo(-d,-d,-a,-d);
    const b=Math.min(.034,h*.28);
    const g=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:true,bevelSegments:3,bevelThickness:b,bevelSize:b,curveSegments:8});
    const mesh=add(parent,g,m,0,y-h*.5);mesh.rotation.x=-pi/2;
  }
  const decks=Array.from({length:3},(_,i)=>{
    const g=new T.Group(); base.add(g);
    board(3.13,.124,.34,obsidian,g,0);
    board(3.134,.026,.325,i===0?lime:green,g,-.094);
    board(3.1,.045,.33,frame,g,-.14);
    return g;
  });
  const dial=decks[0];
  for(const [r,m] of [[1.14,etched],[1.32,green],[1.348,etched]] as const) {
    const ring=add(dial,new T.TorusGeometry(r,.004,5,120),m,0,.099);ring.rotation.x=pi/2;
  }
  const dash=new T.InstancedMesh(new T.BoxGeometry(.012,.006,.062),lime,60);
  const aux=new T.Object3D();
  for(let i=0;i<60;i++){
    const a=pi*i/30;aux.position.set(1.225*Math.sin(a),.1,1.225*Math.cos(a));aux.rotation.y=a;
    aux.scale.z=i%5===0?1.8:.62;aux.updateMatrix();dash.setMatrixAt(i,aux.matrix);
  }
  dial.add(dash);
  for(const x of [-1.32,1.32])for(const z of [-1.32,1.32]){
    add(dial,new T.CylinderGeometry(.055,.055,.013,16),frame,x,.096,z);
    box(dial,black,.063,.008,.013,.003,x,.104,z).rotation.y=.62;
  }
  for(const z of [-1.604,1.604]) for(const i of [0,1,2]) box(dial,i===2?lime:green,.051,.02,.012,.005,-1.15+.09*i,0,z);
  const objects:T.Group[]=[];
  let animate:ReturnType<typeof buildModel>;
  if(specialty){
    animate=buildModel(specialty,rotor,{glass,steel,frame,green,etched,lime,obsidian,black});
  }else{
    const bag=new T.Group(),product=new T.Group(),payment=new T.Group();
    objects.push(bag,product,payment);rotor.add(...objects);

    // The bag is open at the top. Its two tapered shells have their own rims,
    // return folds, inner liner, and chrome hardware.
    function taper(mesh:T.Mesh,depth:number,offset=0){
      const {position:pos, normal}=mesh.geometry.attributes;
      const n=new T.Vector3();
      for(let i=0;i<pos.count;i++){
        const y=pos.getY(i);
        // Transform the original smooth normals with the inverse transpose
        // of the taper so the rounded glass stays seamless.
        n.fromBufferAttribute(normal,i);
        n.x/=1-.078*y;n.z/=1-depth*y;
        n.y+=.078*pos.getX(i)*n.x+(depth*pos.getZ(i)-offset)*n.z;
        n.normalize();normal.setXYZ(i,n.x,n.y,n.z);
        pos.setX(i,pos.getX(i)*(1-.078*y));
        pos.setZ(i,pos.getZ(i)*(1-depth*y)+offset*y);
      }

    }
    const wall=box(bag,glass,2.44,2.04,1.19,.114);
    taper(wall,.18);
    box(bag,obsidian,2.116,.038,.864,.018,0,1.027);
    box(bag,black,2.05,.025,.785,.012,0,1.044);
    for(const z of [-1,1]){
      const handle=[[-.60,.817,z*.517],[-.592,1.14,z*.443],[-.48,1.61,z*.33],[-.253,1.84,z*.275],[.014,1.893,z*.264],[.3,1.791,z*.28],[.51,1.515,z*.37],[.59,1.1,z*.451],[.6,.817,z*.517]];
      wire(bag,frame,handle,.064);
      wire(bag,green,handle.map(([x,y,d])=>[x-.032,y,d+z*.051]),.006);
      for(const x of [-.6,.6]){
        const rivet=add(bag,new T.TorusGeometry(.081,.019,10,34),steel,x,.817,z*.525);
        rivet.rotation.x=-.1*z;
        add(bag,new T.SphereGeometry(.059,20,14),obsidian,x,.817,z*.527);
      }
    }
    // An extruded italic S with a cut highlight and shadowed chrome edge.
    const path=new T.Shape();
    path.moveTo(.543,.59);path.bezierCurveTo(.26,.79,-.415,.795,-.494,.31);
    path.bezierCurveTo(-.56,-.1,.14,-.128,.112,-.35);
    path.bezierCurveTo(.077,-.532,-.22,-.488,-.48,-.305);
    path.lineTo(-.594,-.593);path.bezierCurveTo(-.276,-.862,.427,-.866,.486,-.337);
    path.bezierCurveTo(.542,.122,-.167,.15,-.104,.326);
    path.bezierCurveTo(-.065,.449,.18,.453,.414,.31);path.lineTo(.543,.59);
    const mark=new T.ExtrudeGeometry(path,{depth:.085,bevelSize:.018,bevelThickness:.016,bevelSegments:4,curveSegments:25});
    mark.applyMatrix4(new T.Matrix4().makeShear(0,0,.122,0,0,0));
    const symbol=add(bag,mark,steel,0,-.076,.618);symbol.rotation.x=-.107;
    const seam=wire(bag,etched,[[1.143,.79,0],[1.169,.45,0],[1.208,0,0],[1.28,-.67,0],[1.293,-.8,0]],.006);
    seam.position.x=.017;
    for(let i=0;i<19;i++) box(bag,i%3?etched:green,.012,.105,.006,.002,.82+i*.015,-.813,.69).rotation.x=-.107;
    // Product view: a lathed glass skincare flacon with fluted cap.
    const bottle=new T.LatheGeometry([[0,-1.25],[.60,-1.25],[.70,-1.21],[.735,-1.1],[.735,.38],[.71,.54],[.56,.63],[.39,.69],[.37,.77],[0,.77]].map(([x,y])=>new T.Vector2(x,y)),80);
    add(product,bottle,glass);
    add(product,new T.CylinderGeometry(.415,.415,.65,64),frame,0,1.08);
    add(product,new T.CylinderGeometry(.442,.442,.1,64),steel,0,.756);
    add(product,new T.SphereGeometry(.266,30,20),obsidian,0,1.438).scale.y=1.69;
    const ribs=new T.InstancedMesh(new T.CylinderGeometry(.011,.011,.526,6),steel,54);
    for(let i=0;i<54;i++){
      const a=i/27*pi;ribs.setMatrixAt(i,new T.Matrix4().makeTranslation(.414*Math.sin(a),1.1,.414*Math.cos(a)));
    }
    product.add(ribs);
    const productMark=add(product,mark,steel,0,-.3,.737);productMark.scale.setScalar(.54);
    for(const y of [-.905,-.96]) add(product,new T.TorusGeometry(.738,.005,6,75),lime,0,y).rotation.x=pi/2;
    // Checkout view: layered contactless card with bevelled secure confirmation.
    const card=new T.Group(); payment.add(card);card.rotation.z=.16;
    box(card,obsidian,3.124,1.94,.163,.08,0,.16,-.16);
    box(card,glass,3.124,1.94,.132,.066,0,.16);
    box(card,steel,.48,.36,.044,.022,-.982,.274,.087);
    for(const y of [.205,.346])box(card,obsidian,.48,.011,.004,.001,-.982,y,.112);
    box(card,frame,.238,.35,.006,.002,-.982,.274,.115);
    for(let i=0;i<12;i++) add(card,new T.CircleGeometry(.025,12),lime,-1.161+i*.1+.076*Math.floor(i/4),-.317,.074);
    add(card,new T.CylinderGeometry(.625,.625,.166,64),obsidian,.93,-.358,.196).rotation.x=pi/2;
    add(card,new T.TorusGeometry(.61,.021,10,70),green,.93,-.358,.277);
    wire(card,lime,[[.632,-.37,.316],[.78,-.526,.316],[.852,-.553,.316],[.932,-.5,.316],[1.247,-.167,.316]],.049);
    for(let i=0;i<3;i++) add(card,new T.TorusGeometry(.15+i*.104,.012,5,22,1.5),lime,.86,.54,.092).rotation.z=-.75;
  }
  let active=initial,turn=0,tilt=0,dx=0,dy=0,drag=0,held=false,origin=0,first=true;
  let scroll=0,spread=0,raf=0,visible=false,last=0;
  let w=0,h=0,elapsed=0,dead=false,paused=false;
  const now=objects.map((_,i)=>+(i===active));
  const angles=[-.47,0,.91];
  let angle=angles[initial],front=+(initial===1);
  const render=(time:number)=>{
    raf=0;
    if(dead||!visible||document.hidden||!h)return;
    const dt=Math.max(.001,Math.min((time-last)*.001,.05));last=time;elapsed+=dt;
    const still=reduced.matches||paused;
    const ease=still?1:1-Math.exp(-dt*8);
    turn+=((still?0:dx)+drag-turn)*ease;tilt+=((still?0:dy)-tilt)*ease;spread+=((still?0:scroll)-spread)*ease;
    // Pull back as the layers separate, keeping the lowest deck in frame.
    const d=Math.max(10.21,9.12/camera.aspect)+2.05*spread;
    camera.position.set(0,d*.23-.27,d*.9732);
    const bob=still?0:Math.sin(elapsed*1.1)*.059;
    rotor.position.y=.16+bob+spread*.27;
    rotor.rotation.set(.05+tilt+spread*.18,-.54+turn+(still?0:Math.sin(elapsed*.54)*.125)+spread*1.04,-.092+tilt*.3);
    if(specialty){
      front+= (+(active===1)-front)*ease;
      angle+= (angles[active]-angle)*ease;
      const spin=still?0:Math.sin(elapsed*.62)*.105*(1-front);
      rotor.rotation.set(.02-.25*front+tilt+spread*.18,angle+turn+spin+spread*.9,-.076*(1-front)+tilt*.3);
      animate?.(still?0:elapsed);
    }
    base.rotation.y=-.6+turn*.28-spread*.48;
    decks.forEach((g,i)=>{g.position.y=-1.24-i*(.276+spread*.335);g.rotation.y=i*spread*.21;});
    for(let i=0;i<objects.length;i++){
      const target=+(i===active);
      now[i]=still?target:T.MathUtils.damp(now[i],target,target?6.2:17,dt);
      const size=now[i];const item=objects[i];item.visible=size>.009;
      item.scale.setScalar(Math.max(.001,size));item.rotation.y=(1-size)*2.42;
      item.position.y=(size-1)*.72;
    }
    renderer.render(scene,camera);
    if(first){first=false;onReady();}
    if(!still)raf=requestAnimationFrame(render);
  };
  const request=()=>{if(!raf&&visible&&!document.hidden)raf=requestAnimationFrame(render);};
  const page=()=>{
    if(!paused&&!reduced.matches){
      const r=canvas.getBoundingClientRect();
      scroll=T.MathUtils.clamp((-r.top+90)/Math.max(1,r.height*.84),0,1);
    }
    request();
  };
  const resize=()=>{
    w=canvas.clientWidth;h=canvas.clientHeight;if(!w||!h)return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.65,1500/Math.max(w,h)));
    renderer.setSize(w,h,false);camera.aspect=w/h;
    camera.position.set(0,2.03,9.732);camera.lookAt(0,-.27,0);camera.updateProjectionMatrix();page();
  };
  const down=(e:PointerEvent)=>{if(e.button!==0)return;origin=e.clientX;held=true;canvas.setPointerCapture(e.pointerId);};
  const move=(e:PointerEvent)=>{
    if(held){drag+=(e.clientX-origin)*.0105;origin=e.clientX;}
    if(e.pointerType==="mouse"&&!reduced.matches){dx=(e.offsetX/w-.5)*.7;dy=(e.offsetY/h-.5)*.35;}
    request();
  };
  const leave=()=>{held=false;dx=0;dy=0;request();};
  const watch=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;request();});
  const sizes=new ResizeObserver(resize);sizes.observe(canvas);watch.observe(canvas);
  window.addEventListener("scroll",page,{passive:true});
  document.addEventListener("visibilitychange",request);reduced.addEventListener("change",page);
  canvas.addEventListener("pointerdown",down);canvas.addEventListener("pointermove",move);
  canvas.addEventListener("pointerleave",leave);canvas.addEventListener("lostpointercapture",leave);
  resize();
  return {
    select(index:number){active=index;drag=0;request();},
    pause(value:boolean){paused=value;page();},
    dispose(){
      dead=true;cancelAnimationFrame(raf);sizes.disconnect();watch.disconnect();
      window.removeEventListener("scroll",page);document.removeEventListener("visibilitychange",request);reduced.removeEventListener("change",page);
      canvas.removeEventListener("pointerdown",down);canvas.removeEventListener("pointermove",move);
      canvas.removeEventListener("pointerleave",leave);canvas.removeEventListener("lostpointercapture",leave);
      const geometry=new Set<T.BufferGeometry>(),materials=new Set<T.Material>();
      scene.traverse(m=>{if(m instanceof T.Mesh){geometry.add(m.geometry);materials.add(m.material);if(m instanceof T.InstancedMesh)m.dispose();}});
      geometry.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());renderer.dispose();
    }
  };
}
