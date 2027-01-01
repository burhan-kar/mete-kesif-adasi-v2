import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

// Üç araç da bir kez oluşturulur. dt saniye cinsindendir.
export function careProps(scene) {
  const shapes = new Map(), sphere = new T.SphereGeometry(1,16,10);
  const materials = new Map();
  for (const key of ['wash','feed','love','party']) {
    const group = new T.Group();
    group.name = 'care-' + key;
    group.visible = false;
    shapes.set(key,group);
    scene.add(group);
  }
  function mesh(key,geometry,color,x=0,y=0,z=0) {
    if(!materials.has(color)) materials.set(color,new T.MeshStandardMaterial({
      color,roughness:.42,metalness:0
    }));
    const m = new T.Mesh(geometry,materials.get(color));
    m.position.set(x,y,z);
    shapes.get(key).add(m);
    return m;
  }
  function oval(key,color,x,y,z,w,h,d) {
    const m = mesh(key,sphere,color,x,y,z);
    m.scale.set(w,h,d);
    return m;
  }
  mesh('wash',new RoundedBoxGeometry(.67,.39,.24,3,.096),0xffc33c);
  mesh('wash',new RoundedBoxGeometry(.64,.35,.1,2,.048),0x25a994,0,0,-.117);
  for(const [x,y,r] of [[-.23,.05,.038],[-.11,-.08,.029],[.05,.06,.045],[.21,-.06,.036],[.18,.097,.022]]) {
    oval('wash',0xe5971d,x,y,.119,r,r,.007);
  }
  for(const [x,y,r] of [[-.26,.17,.095],[-.12,.19,.069],[-.05,.26,.045],[.26,-.11,.077]]) {
    oval('wash',0xaceaff,x,y,.105,r,r,r);
    oval('wash',0xffffff,x-r*.3,y+r*.4,.105+r*.85,r*.26,r*.21,r*.1);
  }

  // Havuç ucunun yerel orijinde olması, küçülürken ağza doğru çekilmesini sağlar.
  const profile=[[0,0],[.034,.012],[.116,.32],[.143,.53],[.136,.593],[.09,.633],[0,.64]];
  mesh('feed',new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),20),0xff7f20);
  for(const s of [-1,0,1]) {
    oval('feed',s===0?0x349e3a:0x73c635,s*.08,.73,0,.055,.16,.04).rotation.z=-s*.65;
  }
  for(const [x,y,z] of [[.029,.24,.085],[-.046,.39,.115],[.042,.52,.127]]) {
    oval('feed',0xd65415,x,y,z,.055,.012,.01);
  }

  const heart = new T.Shape();
  heart.moveTo(0,-.29);
  heart.bezierCurveTo(-.12,-.18,-.34,-.045,-.31,.13);
  heart.bezierCurveTo(-.29,.28,-.10,.32,0,.17);
  heart.bezierCurveTo(.10,.32,.29,.28,.31,.13);
  heart.bezierCurveTo(.34,-.045,.12,-.18,0,-.29);
  mesh('love',new T.ExtrudeGeometry(heart,{
    depth:.08,bevelSegments:4,bevelThickness:.069,bevelSize:.035,curveSegments:12
  }),0xff3a70,0,0,-.04);
  oval('love',0xffdae7,-.18,.17,.11,.07,.029,.01).rotation.z=.52;
  for(const [x,y,z] of [[-.28,.18,.05],[.28,.18,.05],[0,.42,.05]]) {
    const star=new T.Mesh(new T.IcosahedronGeometry(.14,0),materials.get(0xffdc6e) || new T.MeshStandardMaterial({color:0xffdc6e,roughness:.35}));
    star.position.set(x,y,z);shapes.get('party').add(star);
  }

  const reduced = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
  let active=null, key='', elapsed=0;
  function play(k) {
    if(active) active.visible=false;
    active=shapes.get(k);
    if(!active) return;
    key=k;
    elapsed=0;
    active.visible=true;
    update(0);
  }
  function smooth(x) {
    const t=T.MathUtils.clamp(x,0,1);
    return t*t*(3-2*t);
  }
  function update(dt) {
    if(!active) return;
    elapsed+=Number.isFinite(dt)?Math.max(dt,0):0;
    const t=elapsed/1.1;
    if(t>=1) { active.visible=false; active=null; return; }
    const still=!!reduced?.matches;
    const approach=still?1:smooth(t/.43), leave=still?0:smooth((t-.73)/.27);
    const contact=still?0:smooth((t-.33)/.11)*(1-leave);
    const beat=contact*Math.sin((t-.43)*Math.PI*8);
    const arc=still?0:Math.sin(Math.PI*approach);
    let size=still?1:smooth(t/.16)*(1-smooth((t-.76)/.24));
    if(key==='wash') {
      active.position.set(-1.08+.78*approach+.22*beat-.4*leave,2.03+.21*approach+.23*arc+.14*leave,1.88-.28*approach);
      active.rotation.set(-.19,.22,-.28+.15*beat);
    } else if(key==='feed') {
      active.position.set(.63*(1-approach),.82+.31*approach+.09*arc+.03*beat,2.16-.13*approach);
      active.rotation.set(.15,.1,-2.03+.27*approach+.075*beat);
      if(!still) size*=1-.58*smooth((t-.47)/.39);
    } else {
      active.position.set(1.13-.39*approach,1.36+.62*approach+.5*leave,1.91);
      active.rotation.set(-.1,-.27,.14+.12*beat);
      size*=1+.085*beat;
    }
    active.scale.setScalar(size);
  }
  return {play,update};
}
