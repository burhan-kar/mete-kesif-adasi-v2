// Kaptan'ın koyu. Geometriler burada üretilir, ağdan varlık indirilmez.
import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export function harbor(bay) {
  const coast = new T.Group();
  coast.name = 'Köpük Koyu';
  bay.add(coast);

  // Ortografik kamerada geniş su düzlemi göğü örter. Ufku kıyının arkasına yerleştir.
  const sky = new T.PlaneGeometry(80, 12);
  const zenith = new T.Color(0x48bafa), horizon = new T.Color(0xfff0d2);
  sky.setAttribute('color', new T.Float32BufferAttribute(
    [zenith, zenith, horizon, horizon].flatMap(c => c.toArray()), 3));
  const backdrop = new T.Mesh(sky, new T.MeshBasicMaterial({vertexColors:true}));
  backdrop.position.set(0, 5.99, -14);
  coast.add(backdrop);

  const pieces = [];
  function add(geometry, color, x, y, z) {
    const g = geometry.index ? geometry.toNonIndexed() : geometry;
    g.translate(x, y, z);
    const rgb = new T.Color(color);
    const colors = new Float32Array(g.attributes.position.count * 3);
    for (let i=0; i<colors.length; i+=3) rgb.toArray(colors, i);
    g.setAttribute('color', new T.BufferAttribute(colors,3));
    pieces.push(g);
  }
  const ball = new T.SphereGeometry(1,12,8);
  const oval = (color,x,y,z,w,h,d) => add(ball.clone().scale(w,h,d),color,x,y,z);
  const stone = new T.DodecahedronGeometry(1,0);
  const rocks = [0x66778c,0x98a3a4,0x83979c,0xc1b4a3];
  const foam = 0xccfff5;
  for (const [x,z,s] of [[1.51,-10.9,1],[-2.85,-11.9,.8],[3.85,-12.7,.65]]) {
    oval(foam,x,.005,z,1.01*s,.014,.78*s);
    oval(0x6f8592,x,.03,z,.81*s,.34*s,.65*s);
    oval(0x89ce89,x,.26*s,z,.67*s,.14*s,.49*s);
    for(let i=0;i<13;i++){
      const angle = i*2*Math.PI/13;
      const r = (.13+.1*Math.sin(i*4)**2)*s;
      add(stone.clone().rotateY(angle).scale(r*1.2,r,r),rocks[i%4],
        x+.72*s*Math.sin(angle),.04,z+.49*s*Math.cos(angle));
    }
    for(const dir of [-1,1]) {
      oval(0x4bb18e,x+.46*s*dir,.36*s,z,.16*s,.18*s,.15*s);
      oval(0xa4de73,x+.35*s*dir,.36*s,z+.14,.13*s,.1*s,.15*s);
    }
  }
  const red=0xe55843, ivory=0xfff4dc, navy=0x284967;
  const tier=(color,y,h,rTop,rBottom=rTop)=>
    add(new T.CylinderGeometry(rTop,rBottom,h,16),color,1.51,y,-10.9);
  tier(navy,.4,.09,.29);
  tier(ivory,.59,.3,.22,.26);
  tier(red,.86,.24,.19,.22);
  tier(ivory,1.11,.26,.16,.19);
  tier(navy,1.26,.065,.25);
  tier(0xffd261,1.405,.23,.148);
  for(const side of [-1,1]) for(const face of [-1,1])
    add(new T.CylinderGeometry(.015,.015,.24,6),navy,1.51+side*.108,1.405,-10.9+face*.108);
  tier(red,1.61,.2,.035,.24);
  oval(navy,1.51,1.74,-10.9,.05,.06,.05);
  oval(navy,1.51,.52,-10.665,.077,.14,.04);
  oval(navy,1.51,1.09,-10.73,.049,.075,.03);
  const island = new T.Mesh(mergeGeometries(pieces),new T.MeshStandardMaterial({vertexColors:true,roughness:.9}));
  coast.add(island);

  const glow = new T.Mesh(ball,new T.MeshBasicMaterial({color:0xffea96,transparent:true,depthWrite:false}));
  glow.position.set(1.51,1.41,-10.88);
  glow.scale.setScalar(.23);
  coast.add(glow);

  // Bulut kümeleri aynı geometriyi paylaşır.
  const cloudShape=mergeGeometries([
    ball.clone().scale(.91,.14,.18),
    ball.clone().scale(.32,.28,.25).translate(-.26,.11,0),
    ball.clone().scale(.38,.39,.34).translate(.16,.16,0),
    ball.clone().scale(.32,.23,.22).translate(.45,.06,0)
  ]);
  const white = new T.MeshBasicMaterial({color:0xfffcf3});
  const clouds=[[-1.45,1.93,.9],[1.1,3.13,1.12],[-3.5,1.19,.74],[3.55,1.5,.98],[-.9,4.76,1.32]].map(([x,y,s])=>{
    const c=new T.Mesh(cloudShape,white);
    c.scale.setScalar(s);c.position.set(x,y,-13.1);coast.add(c);
    return {c,x};
  });

  const wing=ball.clone().scale(.16,.027,.063).translate(.14,0,0);
  const plumage=new T.MeshBasicMaterial({color:0x345b79});
  const birds = [1,.73,.57].map((s,i)=>{
    const body=new T.Group();
    body.scale.setScalar(s);
    const chest=new T.Mesh(ball,white);
    chest.scale.set(.061,.045,.123);
    body.add(chest);
    const wings=[1,-1].map(side=>{
      const w=new T.Mesh(wing,plumage);
      w.rotation.y=side===1?0:Math.PI;
      body.add(w);
      return w;
    });
    coast.add(body);
    return {body,wings,phase:i*.68};
  });
  function update(t,motion){
    const time=motion?t:0;
    glow.material.opacity=.3+.14*Math.sin(time*1.5);
    clouds.forEach(({c,x},i)=>{ c.position.x=x+.29*Math.sin(.15*time+i); });
    birds.forEach(({body,wings,phase})=>{
      const a=time*.39+phase;
      body.position.set(-1.08+phase*1.12+.26*Math.sin(a),1.56+.09*Math.sin(2*a)+phase*.2,-10.4+.5*Math.cos(a));
      body.rotation.z=.16*Math.cos(a);
      const flap=.24+.5*Math.sin(5*time+phase*3);
      wings[0].rotation.z=flap;
      wings[1].rotation.z=flap;
    });
  }
  update(0,false);
  return update;
}
