import * as T from 'three';

// Kaptan Köpük. Eklemler yerel eksenlerinde döner, tek geometri paylaşılır.
export function captain() {
  const body = new T.Group(), head = new T.Group(), arm = new T.Group();
  const sphere = new T.SphereGeometry(1,16,12);
  const materials = new Map();
  const fur=0x975238, cream=0xffdfad, ink=0x291c32, sea=0x167e99, milk=0xfff9e7;
  function part(parent,shade,x,y,z,w,h,d) {
    if(!materials.has(shade)) materials.set(shade,new T.MeshStandardMaterial({color:shade,roughness:shade===ink?.21:.74}));
    const o=new T.Mesh(sphere,materials.get(shade));
    o.position.set(x,y,z);o.scale.set(w,h,d);parent.add(o);
    return o;
  }
  body.add(head,arm);
  head.position.y=.83;
  part(body,fur,0,.34,0,.41,.5,.35);
  part(body,cream,0,.3,.18,.32,.41,.19);
  part(body,sea,0,.53,0,.45,.11,.41);
  part(body,sea,-.24,.39,.32,.09,.22,.065).rotation.z=-.5;
  arm.position.set(.32,.44,0);
  part(arm,fur,0,.23,0,.128,.34,.14);
  part(body,fur,-.39,.31,.08,.13,.3,.14).rotation.z=-.32;
  part(head,fur,0,.16,0,.61,.54,.48);
  const eyes=[];
  for(const side of [-1,1]){
    part(head,fur,.49*side,.47,0,.17,.18,.12);
    part(head,cream,.49*side,.47,.06,.105,.11,.08);
    const eye=new T.Group();head.add(eye);eye.position.set(.235*side,.21,.44);eyes.push(eye);
    part(eye,ink,0,0,0,.071,.09,.048);
    part(eye,milk,-.018,.035,.035,.022,.022,.015);
    part(head,0xeb8e74,side*.36,.07,.365,.086,.042,.04);
    part(head,cream,side*.113,.018,.426,.18,.144,.101);
  }
  part(head,ink,0,.105,.517,.1,.059,.052);
  part(head,ink,0,-.083,.435,.095,.08,.043);
  part(head,0xff8798,0,-.12,.461,.064,.033,.022);
  part(head,sea,0,.63,0,.38,.084,.38);
  part(head,milk,0,.72,0,.42,.15,.42);
  part(head,0xffb624,0,.7,.4,.069,.068,.025);
  return {body,update(t,age,motion){
    const waving=motion && age<2;
    arm.rotation.z=waving ? -.68+.46*Math.sin(age*14) : -2.75;
    head.rotation.z=motion ? .1*Math.sin(t*2) : 0;
    head.rotation.x=motion ? .06*Math.cos(t*3) : 0;
    for(const e of eyes) e.scale.y=motion ? 1-.94*Math.max(0,1-Math.abs(t%4-2)*9) : 1;
  }};
}
