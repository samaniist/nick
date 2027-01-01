// Fixed studio lights in eye space. A local second light source, the glowing
// insert, spills onto the two adjacent edges as the case is pulled apart.
export const vertexShader = `
attribute float finish;
varying float surface;
varying vec3 eye, viewNormal, face, point;
void main(){
  surface = finish;
  face = normal;
  point = position;
  vec4 p = modelViewMatrix * vec4(position,1.);
  viewNormal = normalMatrix * normal;
  eye = -p.xyz;
  gl_Position = projectionMatrix * p;
}`;

export const fragmentShader = `
varying float surface;
varying vec3 eye, viewNormal, face, point;
uniform float opening;
float glow(float distanceToLight, float spread){
  return exp(-abs(distanceToLight)/spread);
}
void main() {
  vec3 n=normalize(viewNormal);
  vec3 e=normalize(eye);
  vec3 r=reflect(-e,n);
  float x=point.x, y=point.y, z=point.z;
  float up=face.y, side=abs(face.x), front=abs(face.z);
  float rx=r.x, ry=r.y;
  float facing=max(0.,dot(n,e));
  float style=floor(surface+.5);
  float diag=rx+.38*ry;
  float rim=pow(1.-min(1.,facing),3.);
  float key=glow(diag+.55,.24)+.65*glow(ry-.83,.11)+.69*glow(diag-.78,.125);
  float edge=glow(diag+.72,.035)+glow(ry+.56,.049)+glow(ry-.97,.026)+glow(diag-.88,.026);
  float sweep=1.16*x+.79*z+.37*y+.8*rx;
  float diffuse=.20+.58*front+.29*side+.63*max(0.,up);
  float fiber=fract(sin(floor((y+up*z)*277.)*12.764)*341.77)-.5;
  float grain=fract(sin((x+front*y)*578.+(z+side*y)*315.)*156.29)-.5;
  float variation=.015*grain+.016*fiber;
  float gloss=glow(sweep+1.6,.59)+.38*glow(sweep-.12,.62);
  float highlight=glow(sweep+1.60,.075);
  float bevel=clamp(7.*(1.-max(max(front,side),abs(up))),0.,1.);
  float distanceToCorner=abs(x)*.63+abs(z)*.67;
  float light=0.;
  float warm=0.;
  float gold=0.;
  float orange=0.;
  if (style<1.5) {
    // Milled graphite, polished chamfers and recessed lid markings.
    float falloff=.32+.68*smoothstep(-1.3,1.3,-x-z*.47);
    light=diffuse*(.075+.095*falloff+.082*gloss+.022*highlight);
    light+=variation+rim*.083+.046*key+.024*edge;
    light+=bevel*(.115+.29*key+.46*edge+.28*gloss);
    if (style<.5) {
      float wash=glow(.492-y,.18)*(1.-opening*.39);
      orange=wash*(.57+.41*gloss)*smoothstep(-.28,.32,y);
      light+=.04*glow(y+.397,.035);
      light*=1.-.38*smoothstep(.15,.43,-y);
      if (y<.15 && y>-.19 && side>.99 && abs(z-.697)<.425) light*=.32;
    } else {
      float edgeDist=min(1.66-abs(x),1.535-abs(z));
      float ink=smoothstep(.994,1.,up);
      light+=ink*(.062*gloss+.029*highlight+.013*falloff-.046);
      light-=ink*.075*glow(edgeDist-.196,.007);
      light+=ink*.09*glow(edgeDist-.183,.006);
      light+=ink*.035*glow(edgeDist-.086,.009);
      orange+=.47*glow(y+.20,.115)*(1.-ink);
      orange+=ink*.039*glow(sweep-.3,.64);
      if (edgeDist<.255 && edgeDist>.241 && up>.99 && distanceToCorner>1.56) gold+=.57;
      if (up>.99 && z>1.16 && z<1.236 && abs(x)<.31 && fract(x*24.)>.72) light+=.22;
    }
  } else if (style<3.5 || style>9.5) {
    float silver=glow(sweep+.87,.45)+glow(sweep-1.6,.51);
    light=.12+.21*key+.35*edge+.29*gloss+.22*bevel+.33*silver+variation;
    if (style<2.5) light*=.49;
    if (style>9.5) light+=.29;
    warm=.116*rim;
  } else if (style<4.5 || style==8.) {
    // Amber anodising with two warm softboxes and a cool razor edge.
    float shine=glow(sweep+.68,.51)+.75*glow(sweep-1.36,.66);
    float line=glow(sweep+.76,.074);
    gold=(.29+.48*diffuse+.18*key+.39*shine)*(.72+.28*up);
    orange=.39-.26*shine;
    light=.228*shine+.146*line+.15*edge+.09*rim+variation;
    light+=bevel*(.28+.32*edge+.15*gloss);
    if (style==4.) {
      gold*=.82;
      if (up>.98) {
        float edgeDist=min(1.495-abs(x),1.37-abs(z));
        float bands=glow(edgeDist-.064,.011)+glow(edgeDist-.13,.023);
        float contact=glow(edgeDist,.08+.18*opening);
        gold=.56*contact+.52*bands;
        orange=.43*contact+.22*gloss+.15*bands;
        light=.056+.165*contact+.19*bands+.033*gloss+variation;
      }
    }
  } else if (style<5.5) {
    orange=.78;
    light=.16+.64*glow(sweep+1.6,.56)+.19*key;
    gold=.46;
  } else if (style<6.5) {
    float wave=.5+.5*sin((x+z)*100.);
    float caustic=glow(sweep+1.48,.61)+.47*glow(sweep-.80,.32);
    orange=.84+.26*wave+.11*key;
    gold=.25+.42*wave+.17*caustic;
    light=.073+.09*wave+.39*caustic+.28*bevel+variation;
  } else if (style<7.5) {
    light=.019+.052*key+.048*edge;
    float d=min(1.495-abs(x),1.37-abs(z));
    float led=glow(d-.108,.017)+.72*glow(d-.23,.009);
    orange=(.68*glow(d,.21)+.53*led)*max(0.,up)+.17*rim;
    gold=.62*led*max(0.,up);
  } else {
    light=.22+.13*front+.15*gloss;
  }
  // These are display-referred values, with the colour transform baked in.
  gl_FragColor = vec4(
    .918*light+gold+orange+warm,
    .975*light+.584*gold+.242*orange+.44*warm,
    1.06*light+.111*gold+.008*orange+.18*warm,
    1.
  );
}`;
