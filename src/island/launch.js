import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Kaptanın teknesi. Sabit parçalar tek çizim çağrısında birleştirilir.
export function launchBoat() {
  const boat = new T.Group();
  boat.name = 'Mercan';
  const parts = [];
  const wood = 0x9b5436, honey = 0xefad60, ivory = 0xfff6de, blue = 0x087a9b;
  function add(g, color, x=0, y=0, z=0) {
    const c = new T.Color(color);
    const colors = new Float32Array(g.attributes.position.count*3);
    for(let i=0; i<colors.length; i+=3) c.toArray(colors,i);
    g.setAttribute('color',new T.BufferAttribute(colors,3));
    g.translate(x,y,z);
    parts.push(g);
  }
  function plank(color,...profile) {
    const g = new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,h)),48);
    const p = g.attributes.position;
    for(let i=0;i<p.count;i++) {
      const x=p.getX(i);
      p.setXYZ(i,1.74*x,p.getY(i)+.19*x*x,.68*p.getZ(i));
    }
    g.computeVertexNormals();
    add(g,color);
  }
  plank(blue,[0,-.25],[.64,-.22],[.81,.06]);
  plank(ivory,[.81,.06],[.845,.13]);
  plank(0xdc423f,[.845,.13],[.913,.29]);
  plank(0xff6b4d,[.91,.29],[.98,.48]);
  plank(wood,[.98,.48],[1,.51],[.93,.51]);
  plank(honey,[1,.51],[1.01,.57],[.98,.59],[.92,.59],[.92,.53],[0,.53]);
  const rod = (a,b,r,col) => {
    const v=new T.Vector3(...a), w=new T.Vector3(...b);
    const mid=v.clone().lerp(w,.5), d=w.sub(v);
    const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());
    add(new T.CylinderGeometry(r,r,v.distanceTo(new T.Vector3(...b)),10).applyQuaternion(q),
      col,mid.x,mid.y,mid.z);
  };
  rod([.09,.5,0],[.09,2.79,0],.054,wood);
  rod([.09,.87,0],[1.48,.87,0],.041,honey);
  rod([.09,2.47,-.04],[1.64,.74,-.04],.012,wood);
  rod([.09,2.47,-.04],[-1.62,.74,-.04],.012,wood);
  add(new T.SphereGeometry(.078,12,8),0xffbe34,.09,2.79,0);
  for(const x of [-1.08,-.56,.56,1.08]) {
    const y=.32+.08*x*x, z=.635*Math.sqrt(1-(x/1.61)**2);
    add(new T.CylinderGeometry(.095,.095,.065,20).rotateX(Math.PI/2),0x155174,x,y,z);
    add(new T.TorusGeometry(.1,.021,6,20),0xffcb61,x,y,z+.035);
    add(new T.SphereGeometry(.023,8,6),ivory,x-.027,y+.032,z+.038);
  }
  add(new T.TorusGeometry(.192,.059,8,32),ivory,0,.415,.709);
  for(let j=0;j<4;j++) add(new T.TorusGeometry(.192,.062,8,6,.78)
    .rotateZ(j*Math.PI/2-.39),0xfc4034,0,.415,.709);
  const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.65,side:T.DoubleSide});
  boat.add(new T.Mesh(mergeGeometries(parts),material));
  parts.forEach(g=>g.dispose());

  // Kumaşın direk ve bumba kenarları sabittir.
  const sail=new T.PlaneGeometry(1,1,16,24);
  const pos=sail.attributes.position, uv=sail.attributes.uv;
  const colors=[];
  for(let i=0;i<pos.count;i++){
    const u=uv.getX(i),v=uv.getY(i);
    pos.setXYZ(i,.15+u*(1.25-1.2*v),.915+1.52*v,.045);
    const band=v<=.042 || (v>=.25 && v<=.3334);
    colors.push(...new T.Color(band?blue:v>.91?0xffb526:ivory).toArray());
  }
  sail.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  boat.add(new T.Mesh(sail,material));
  const flag=new T.BufferGeometry();
  flag.setAttribute('position',new T.Float32BufferAttribute([0,0,0,-.56,-.12,0,0,-.24,0],3));
  flag.computeVertexNormals();
  const pennant=new T.Mesh(flag,new T.MeshStandardMaterial({color:0xff4c43,side:T.DoubleSide}));
  pennant.position.set(.09,2.72,0);
  boat.add(pennant);
  let last=-Infinity;
  boat.userData.sailUpdate=(t,motion)=>{
    const time=motion?t:0;
    if(Math.abs(time-last)<1/30) return;
    last=time;
    pennant.rotation.y=.24*Math.sin(time*4);
    pennant.rotation.z=.08*Math.sin(time*3);
    for(let i=0;i<pos.count;i++){
      const u=uv.getX(i),v=uv.getY(i);
      const billow=Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
      pos.setZ(i,.045+billow*(.25+.055*Math.sin(time*2.6-u*3-v)));
    }
    pos.needsUpdate=true;
    sail.computeVertexNormals();
  };
  boat.userData.sailUpdate(0,false);
  return boat;
}
