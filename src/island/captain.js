import * as T from 'three';

// Kaptan Köpük. Eklemler yerel eksenlerinde döner, tek geometri paylaşılır.
export function captain(detailed=false) {
  const body = new T.Group(), head = new T.Group(), arm = new T.Group();
  const sphere = new T.SphereGeometry(1,detailed?32:16,detailed?20:12);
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
  const eyes=[], ears=[];
  for(const side of [-1,1]){
    ears.push(part(head,fur,.49*side,.47,0,.17,.18,.12));
    part(head,cream,.49*side,.47,.06,.105,.11,.08);
    const eye=new T.Group();head.add(eye);eye.position.set(.235*side,.21,.44);eyes.push(eye);
    part(eye,ink,0,0,0,.071,.09,.048);
    part(eye,milk,-.018,.035,.035,.022,.022,.015);
    part(head,0xeb8e74,side*.36,.07,.365,.086,.042,.04);
    part(head,cream,side*.113,.018,.426,.18,.144,.101);
  }
  part(head,ink,0,.105,.517,.1,.059,.052);
  part(head,ink,0,-.083,.435,.095,.08,.043);
  const tongue=part(head,0xff8798,0,-.12,.461,.064,.033,.022);
  part(head,sea,0,.63,0,.38,.084,.38);
  part(head,milk,0,.72,0,.42,.15,.42);
  part(head,0xffb624,0,.7,.4,.069,.068,.025);
  const wrist=new T.Group();
  arm.add(wrist);wrist.position.y=.49;
  if(detailed){
    const curve=(parent,points,width,shade)=>{
      const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
      const line=new T.Mesh(new T.TubeGeometry(path,12,width,5,false),materials.get(shade));
      parent.add(line);
    };
    part(wrist,fur,0,.02,0,.144,.164,.135);
    part(wrist,cream,0,.006,.119,.074,.068,.024);
    for(let i=-1;i<=1;i++)part(wrist,cream,.071*i,.095-.022*Math.abs(i),.095,.029,.035,.024);
    for(const d of [-1,1]){
      part(head,milk,d*.251,.177,.483,.009,.009,.009);
      for(let i=0;i<3;i++){
        const y=.06-i*.045;
        curve(head,[[.17*d,y,.518],[.36*d,y-.02,.521],[.55*d,y+.058-i*.055,.46]],.0045,ink);
      }
      curve(head,[[.168*d,.345,.43],[.226*d,.378,.413],[.299*d,.352,.395]],.013,ink);
    }
    // Denizci şapkasının çapa rozeti ve fuların dikişleri.
    curve(head,[[0,.747,.472],[0,.705,.479],[0,.661,.472]],.009,sea);
    curve(head,[[-.042,.696,.474],[0,.666,.475],[.042,.696,.474]],.009,sea);
    curve(body,[[-.29,.5,.314],[0,.495,.397],[.29,.50,.314]],.012,milk);
    part(body,0xffb624,-.19,.49,.375,.078,.074,.056);
  }
  return {body,update(t,age,motion){
    const phase=Math.max(0,age);
    const ease=x=>{const a=Math.max(0,Math.min(1,x));return a*a*(3-2*a)};
    const hello=motion?ease(phase/.32)*(1-ease((phase-1.72)/.48)):0;
    arm.rotation.z=-2.75+hello*(1.94+.29*Math.sin(phase*11));
    wrist.rotation.z=hello*.36*Math.sin(phase*11-.7);
    const breathe=motion?Math.sin(t*2.45):0;
    head.position.y=.83+.013*breathe;
    head.rotation.z=.048*breathe+.085*hello;
    head.rotation.y=motion?.11*Math.sin(t*1.24)*(1-hello):0;
    head.rotation.x=.035*breathe+.078*hello*Math.cos(phase*6);
    tongue.position.y=-.12-.016*hello;
    ears.forEach((ear,i)=>ear.rotation.z=(i?1:-1)*.16*hello*Math.sin(phase*12));
    for(const e of eyes) e.scale.y=motion ? 1-.94*Math.max(0,1-Math.abs(t%4-2)*9) : 1;
  }};
}
