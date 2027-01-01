import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

// A rigid presentation case, two removable inserts and a stamped metal badge.
// Machined details on a given piece share a draw call, including the relief.
const finish = {
  graphite: 0, cap: 1, trim: 2, alloy: 3, copper: 4, light: 5,
  crystal: 6, black: 7, badge: 8, engraving: 9, mark: 10,
} as const;
type Finish = keyof typeof finish;
const pi = Math.PI;

class Part {
  private xyz: number[] = [];
  private n: number[] = [];
  private codes: number[] = [];

  add(g: T.BufferGeometry, surface: Finish, x: number, y: number, z: number) {
    const index = g.index;
    const pos = g.attributes.position;
    const norm = g.attributes.normal;
    for (let i = 0; i < (index?.count ?? pos.count); i++) {
      const j = index ? index.getX(i) : i;
      this.xyz.push(pos.getX(j) + x, pos.getY(j) + y, pos.getZ(j) + z);
      this.n.push(norm.getX(j), norm.getY(j), norm.getZ(j));
      this.codes.push(finish[surface]);
    }
    g.dispose();
  }

  block(surface: Finish, w: number, h: number, d: number, y: number, radius = .035, x = 0, z = 0) {
    const g = radius > 0
      ? new RoundedBoxGeometry(w, h, d, radius > .043 ? 5 : 2, radius)
      : new T.BoxGeometry(w, h, d);
    this.add(g, surface, x, y, z);
  }

  // Draw in the X/Y plane and lay the stamp flat on the lid.
  stamp(shape: T.Shape, height: number, surface: Finish = "badge", face = false) {
    const g = new T.ExtrudeGeometry(shape, {
      depth: height, bevelSegments: 3, curveSegments: 20,
      bevelSize: face ? .002 : .012, bevelThickness: face ? .002 : .011,
    });
    if (face) this.add(g, surface, -1.11, -.02, 1.526);
    else this.add(g.rotateX(-pi / 2), surface, 0, .224, 0);
  }

  mesh(material: T.ShaderMaterial) {
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(this.xyz, 3));
    g.setAttribute("normal", new T.Float32BufferAttribute(this.n, 3));
    g.setAttribute("finish", new T.Float32BufferAttribute(this.codes, 1));
    return new T.Mesh(g, material);
  }
}

function polygon(...points: number[]) {
  const shape = new T.Shape();
  shape.moveTo(points[0], points[1]);
  for (let i = 2; i < points.length; i += 2) shape.lineTo(points[i], points[i+1]);
  shape.closePath();
  return shape;
}

function rectangle(x: number, y: number, w: number, h: number, r = .024) {
  const l = x - w / 2, b = y - h / 2, t = y + h / 2, right = x + w / 2;
  const s = new T.Shape();
  s.moveTo(l + r, b);
  s.lineTo(right - r, b);
  s.quadraticCurveTo(right, b, right, b + r);
  s.lineTo(right, t - r);
  s.quadraticCurveTo(right, t, right - r, t);
  s.lineTo(l + r, t);
  s.quadraticCurveTo(l, t, l, t - r);
  s.lineTo(l, b + r);
  s.quadraticCurveTo(l, b, l + r, b);
  return s;
}

function ring(x: number, y: number, r: number, inner = 0) {
  const s = new T.Shape();
  s.absarc(x, y, r, 0, 2 * pi, false);
  if (inner > 0) {
    const hole = new T.Path();
    hole.absarc(x, y, inner, 0, 2 * pi, true);
    s.holes.push(hole);
  }
  return s;
}

function emblem(target: Part, face: boolean) {
  const scale = face ? .008 : .049;
  const scaled = (...v: number[]) => polygon(...v.map(n => n * scale));
  target.stamp(scaled(-20,-18, -13,18, -2,18, 14,-18, 3,-18, -6,3, -10,-18), face ? .008 : .059, face ? "mark" : "badge", face);
  target.stamp(scaled(9,18, 20,18, 14,-12, 7,4), face ? .008 : .059, face ? "copper" : "badge", face);
}

// These are actual reliefs. Each face catches and occludes light as the box turns.
function decorate(target: Part, kind: string) {
  const plate = (s: T.Shape, height = .052) => target.stamp(s, height);
  switch (kind) {
    case "listing-optimization":
      plate(ring(.19,-.02,.52,.36));
      plate(polygon(.49,-.47,.65,-.31,1.05,-.71,.89,-.87));
      plate(rectangle(-.23,.8,1.47,.16));
      plate(rectangle(-.67,.29,.6,.16));
      plate(rectangle(-.77,-.21,.4,.16));
      plate(rectangle(-.48,-.71,.98,.16));
      break;
    case "ppc":
      for (const r of [.88,.57]) {
        const s = new T.Shape();
        s.absarc(-.05,-.03,r,.97,2*pi+.55,false);
        s.absarc(-.05,-.03,r-.144,2*pi+.55,.97,true);
        s.closePath();
        plate(s);
      }
      plate(ring(-.05,-.03,.22));
      plate(polygon(.076,.207,.58,.716,.53,.952,1.033,1.014,.967,.518,.71,.582,.19,.037),.09);
      break;
    case "product-images": {
      const camera = rectangle(0,-.076,2.1,1.32,.19);
      camera.holes.push(ring(0,-.076,.496));
      plate(camera);
      plate(ring(0,-.076,.36,.19), .09);
      plate(polygon(-.56,.68,-.4,.899,.40,.899,.56,.68));
      break;
    }
    case "aplus-content": {
      const a = polygon(-1.07,-.77,-.5,.77,-.1,.77,.47,-.77,.12,-.77,.02,-.46,-.62,-.46,-.72,-.77);
      a.holes.push(polygon(-.53,-.17,-.07,-.17,-.30,.51));
      plate(a);
      plate(polygon(.59,-.068,.59,.212,.31,.212,.31,.45,.59,.45,.59,.73,.83,.73,.83,.45,1.11,.45,1.11,.212,.83,.212,.83,-.068));
      break;
    }
    case "brand-store":
      plate(polygon(-.93,.014,-.74,.014,-.74,-.65,-.32,-.65,-.32,-.14,.32,-.14,.32,-.65,.74,-.65,.74,.014,.93,.014,.93,-.84,-.93,-.84));
      for (let i = -2; i <= 2; i++) {
        const x = i * .434;
        const s = new T.Shape();
        s.moveTo(x - .18,.316);
        s.lineTo(x * .82 - .14,.836);
        s.lineTo(x * .82 + .14,.836);
        s.lineTo(x + .18,.316);
        s.absarc(x,.316,.18,0,-pi,true);
        plate(s);
      }
      break;
    case "catalog-management":
      plate(rectangle(0,.63,.64,.49,.06));
      plate(polygon(-.84,-.28,-.84,.069,-.08,.069,-.08,.274,.08,.274,.08,.069,.84,.069,.84,-.28,.68,-.28,.68,-.069,.08,-.069,.08,-.28,-.08,-.28,-.08,-.069,-.68,-.069,-.68,-.28));
      for (let i=-1; i<=1; i++) plate(rectangle(i * .76,-.63,.536,.46,.06));
      break;
    case "account-management":
      for (let i = 0; i < 3; i++) {
        const h = .60 + .54 * i;
        plate(rectangle((i-1)*.605, h/2-.834,.394,h,.04),.038+i*.045);
      }
      break;
    default:
      emblem(target, false);
  }
}

export function makeCase(kind: string, material: T.ShaderMaterial) {
  const base = new Part();
  base.block("black",3.08,.12,2.83,-.448,.045);
  base.block("graphite",3.3,.91,3.05,0,.088);
  base.block("trim",3.286,.029,3.036,.397,.012);
  base.block("black",3.22,.056,2.97,.456,.023);
  base.block("alloy",3.20,.04,2.95,.49,.017);
  base.block("light",3.08,.044,2.83,.527,.018);
  base.block("black",2.99,.11,2.74,.588,.048);
  emblem(base,true);
  // Side ribs, micro-etched SKU, and a recessed, knurled pull-tab.
  for (let i=0; i<10; i++) base.block("engraving",.009,.466,.024,-.016,0,1.652,-.977+i*.067);
  for (let i=0; i<29; i++) {
    const h = i % 7 === 0 ? .191 : .151;
    base.block("engraving",i%3===0 ? .019 : .008,h,.006,h/2-.117,0,.65+i*.024,1.526);
  }
  base.block("black",.016,.296,.828,-.02,.008,1.653,.697);
  base.block("copper",.036,.211,.739,-.02,.017,1.673,.697);
  for (let i=0; i<16; i++) base.block("black",.005,.168,.006,-.02,0,1.692,.47+i*.03);

  const first = new Part();
  first.block("copper",2.91,.063,2.66,-.098,.023);
  first.block("crystal",2.99,.202,2.74,0,.041);
  first.block("light",2.94,.035,2.69,.097,.012);

  const second = new Part();
  second.block("graphite",3.11,.146,2.86,0,.046);
  second.block("alloy",3.124,.024,2.874,.034,.01);
  second.block("copper",2.99,.062,2.74,.075,.026);
  second.block("light",2.97,.038,2.72,-.081,.018);

  const lid = new Part();
  lid.block("light",3.09,.076,2.84,-.24,.033);
  lid.block("trim",3.26,.072,3.01,-.205,.019);
  lid.block("cap",3.32,.43,3.07,0,.08);
  decorate(lid,kind);

  const object = new T.Group();
  const floor = base.mesh(material), glass = first.mesh(material), tray = second.mesh(material), top = lid.mesh(material);
  object.add(floor,glass,tray,top);
  object.position.y = .076;

  function pose(yaw: number, tilt: number, open: number) {
    object.rotation.set(.627 + tilt,-.552 + yaw,0,"XYZ");
    floor.position.y = -.725 - open * .34;
    glass.position.y = .093 - open * .116;
    tray.position.y = .402 + open * .103;
    top.position.y = .948 + open * .35;
    top.rotation.x = .024 + open * .082;
    top.rotation.y = .032 + open * .106;
  }
  pose(0,0,0);
  return { object, pose };
}

export function fitCamera(camera: T.PerspectiveCamera, aspect: number) {
  camera.aspect = aspect;
  camera.position.z = 12.22 / Math.min(1,aspect);
  camera.updateProjectionMatrix();
}
