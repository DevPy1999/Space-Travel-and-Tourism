import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';

export type FlightScene={dispose:()=>void;setMotion:(enabled:boolean)=>void};

// Bake volumetric density and self-shadowing once. The animation uses only
// textured billboards; there is no raymarching or noise generation per frame.
function cloudTexture(renderer:THREE.WebGLRenderer){
  const target=new THREE.WebGLRenderTarget(256,128,{depthBuffer:false});
  const material=new THREE.ShaderMaterial({
    transparent:true,
    vertexShader:'varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:`
      precision highp float; varying vec2 vUv;
      float hash(vec3 p){p=fract(p*.3183099+vec3(.1,.2,.3));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      float noise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
          mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
      float fbm(vec3 p){return .53*noise(p)+.27*noise(p*2.03+7.)+.13*noise(p*4.09+17.)+.07*noise(p*8.13);}
      float density(vec3 p){return max(0.,1.-length(p*vec3(.49,1.1,1.1))-.42+(fbm(p*3.+vec3(5,11,2))-.35)*.95);}
      void main(){
        vec3 p=vec3((vUv-.5)*vec2(5.6,2.8),-1.4),sun=normalize(vec3(1.,1.6,-.8));
        vec3 color=vec3(0.);float alpha=0.;
        for(int i=0;i<24;i++){
          p.z+=.118;float d=density(p);
          if(d>.001){
            float shadow=density(p+sun*.24)*1.8+density(p+sun*.55)*1.25;
            vec3 light=mix(vec3(.39,.48,.58),vec3(1.,.98,.93),exp(-shadow*3.));
            float a=1.-exp(-d*.36);color+=(1.-alpha)*a*light;alpha+=(1.-alpha)*a;
          }
        }
        gl_FragColor=vec4(color/max(alpha,.001),alpha);
      }`
  });
  const scene=new THREE.Scene();
  const quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),material);scene.add(quad);
  renderer.setRenderTarget(target);renderer.render(scene,new THREE.Camera());renderer.setRenderTarget(null);
  quad.geometry.dispose();material.dispose();return target;
}

export async function createFlightScene(host:HTMLDivElement):Promise<FlightScene>{
  const mobile=host.clientWidth<700;
  const renderer=new THREE.WebGLRenderer({alpha:true,antialias:!mobile,powerPreference:'high-performance'});
  let ratio=Math.min(devicePixelRatio,mobile?1:1.25);
  renderer.setPixelRatio(ratio);renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;
  renderer.setClearColor(0x000000,0);renderer.domElement.setAttribute('aria-hidden','true');
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(39,1,.1,80);
  scene.add(new THREE.HemisphereLight(0xdbefff,0x6e8193,2.6));
  const sun=new THREE.DirectionalLight(0xfff1dd,3.3);sun.position.set(4,6,-3);scene.add(sun);
  const fill=new THREE.DirectionalLight(0xd4eaff,1.2);fill.position.set(-2,2,7);scene.add(fill);

  let model:THREE.Group;
  try{model=(await new GLTFLoader().loadAsync('/assets/models/b787.glb')).scene;}
  catch(error){renderer.dispose();throw error;}
  const bounds=new THREE.Box3().setFromObject(model),center=bounds.getCenter(new THREE.Vector3()),size=bounds.getSize(new THREE.Vector3());
  model.position.sub(center);
  const normalized=new THREE.Group();normalized.add(model);normalized.scale.setScalar(5.5/Math.max(size.x,size.z));
  normalized.rotation.y=2.55;
  model.traverse(object=>{
    if(object instanceof THREE.Mesh){
      (Array.isArray(object.material)?object.material:[object.material]).forEach(material=>{
        if(material instanceof THREE.MeshStandardMaterial){
          material.roughness=.4;material.metalness=.18;
          // Keep the windows and light wings while giving the painted
          // fuselage a deep navy finish consistent with the footer.
          material.onBeforeCompile=shader=>{
            shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
              float greenDominance=diffuseColor.g-max(diffuseColor.r,diffuseColor.b);
              float paintGreen=smoothstep(.002,.018,greenDominance)*smoothstep(.018,.055,diffuseColor.g);
              float paintShade=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
              vec3 navy=vec3(.11,.25,.42)+vec3(paintShade*.3);
              diffuseColor.rgb=mix(diffuseColor.rgb,navy,paintGreen*.98);`);
          };
          material.customProgramCacheKey=()=> 'navy-airliner-v3';
          if(material.map)material.map.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
        }
      });
    }
  });
  const plane=new THREE.Group();plane.add(normalized);scene.add(plane);
  const bakedCloud=cloudTexture(renderer);
  const clouds:{sprite:THREE.Sprite;x:number;speed:number}[]=[];
  for(let i=0;i<(mobile?7:10);i++){
    const depth=i%3;
    const material=new THREE.SpriteMaterial({map:bakedCloud.texture,color:depth===0?0xdce5eb:0xf5f2ec,opacity:depth===0?.48:.84,depthWrite:false});
    const sprite=new THREE.Sprite(material),x=(i*7.11)%36-18;
    sprite.position.set(x,-1.3-(i%4)*.43,-5+depth*1.8);
    const scale=4+(i%3)*1.4;sprite.scale.set(scale*2,scale,1);
    clouds.push({sprite,x,speed:.27+depth*.11});scene.add(sprite);
  }
  const contrailLength=6.2;
  const contrailGeometry=new THREE.PlaneGeometry(contrailLength,1,32,1);
  const contrailMaterials=[.17,.43].map((width,index)=>new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,side:THREE.DoubleSide,
    uniforms:{uTime:{value:0},uStrength:{value:index===0?.62:.2}},
    vertexShader:`varying vec2 vUv;uniform float uTime;
      void main(){vUv=uv;vec3 p=position;
        p.y=(uv.y-.5)*${width.toFixed(2)}*(1.+uv.x*.6);
        p.y+=sin(uv.x*11.-uTime*1.3)*.035*uv.x;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
    fragmentShader:`varying vec2 vUv;uniform float uTime;uniform float uStrength;
      void main(){float cross=1.-smoothstep(.18,1.,abs(vUv.y*2.-1.));
        float fade=smoothstep(.02,.08,vUv.x)*(1.-smoothstep(.76,1.,vUv.x));
        float wisps=.85+.15*sin(vUv.x*42.-uTime*2.2);
        gl_FragColor=vec4(vec3(.88,.94,1.),cross*fade*wisps*uStrength);}`
  }));
  const engineMesh=model.getObjectByName('airplane_787.001')??model.children.find(child=>child instanceof THREE.Mesh);
  if(!engineMesh){renderer.dispose();throw new Error('Aircraft engine geometry is unavailable');}
  plane.updateMatrixWorld(true);
  const enginePoint=(x:number,side:number)=>plane.worldToLocal(engineMesh.localToWorld(new THREE.Vector3(x,side*376,322)));
  const trailAxis=new THREE.Vector3(1,0,0);
  for(const side of [-1,1]){
    // The GLB merges its engine parts into one mesh. These points sit at the
    // aft end of its two nacelles in the mesh's own coordinates.
    const outlet=enginePoint(255,side);
    const aft=enginePoint(355,side).sub(outlet).normalize();
    for(const material of contrailMaterials){
      const trail=new THREE.Mesh(contrailGeometry,material);
      trail.position.copy(outlet).addScaledVector(aft,.38+contrailLength/2);
      trail.quaternion.setFromUnitVectors(trailAxis,aft);
      plane.add(trail);
    }
  }
  host.appendChild(renderer.domElement);
  let visible=false,motion=true,disposed=false,previous=0,elapsed=0,frames=0,slow=0,frameInterval=0,scrollFrame=0;
  let pointerX=0,pointerY=0,scrollTarget=0,scroll=0,small=mobile;
  const cameraTarget=new THREE.Vector3();
  const render=(time:number,still=false)=>{
    if(disposed)return;
    const dt=previous?Math.min((time-previous)/1000,.035):0;previous=time;
    if(!still)elapsed+=dt;
    const damping=1-Math.exp(-dt*3.5);scroll+=(scrollTarget-scroll)*damping;
    const observerTravel=elapsed*.23+.18*Math.sin(elapsed*.38);
    const aircraftWobble=.14*Math.sin(elapsed*.82)+.04*Math.sin(elapsed*1.64);
    plane.position.set((small?0:2.25)+.1*Math.sin(elapsed*.38),(small?-1.1:.12)+aircraftWobble,0);
    plane.scale.setScalar(small?.75:1);
    plane.rotation.set(.025*Math.sin(elapsed*.76),.038*Math.sin(elapsed*.46),-.04+.075*Math.sin(elapsed*.72));
    contrailMaterials.forEach(material=>{material.uniforms.uTime.value=elapsed;});
    cameraTarget.set(pointerX*.22+.1*Math.sin(observerTravel*.72),3.8+pointerY*.12+scroll*.12+.18*Math.sin(observerTravel*2.3)+.055*Math.sin(observerTravel*4.3),(small?10:9.4)+.16*Math.sin(observerTravel*.85));
    if(still)camera.position.copy(cameraTarget);else camera.position.lerp(cameraTarget,damping);
    camera.lookAt(0,small?-.3:0,0);
    clouds.forEach(({sprite,x,speed})=>{sprite.position.x=((x+18+observerTravel*speed*9)%36+36)%36-18;});
    renderer.render(scene,camera);frames++;
    if(frames%60===0){host.dataset.frames=String(frames);host.dataset.drawCalls=String(renderer.info.render.calls);host.dataset.triangles=String(renderer.info.render.triangles);}
    if(!still&&dt>.045)slow++;else slow=Math.max(0,slow-2);
    if(slow>12){
      frameInterval=1000/30;
      if(ratio>.8){ratio=Math.max(.8,ratio-.25);renderer.setPixelRatio(ratio);}
      slow=0;
    }
  };
  const resize=()=>{const width=host.clientWidth,height=host.clientHeight;small=width<700;renderer.setSize(width,height,false);camera.aspect=width/height;camera.fov=small?47:39;camera.updateProjectionMatrix();render(performance.now(),true);};
  const updateLoop=()=>{previous=0;const running=visible&&motion&&!document.hidden;renderer.setAnimationLoop(running?time=>{if(!previous||time-previous>=frameInterval)render(time);}:null);host.dataset.running=String(running);if(visible&&!running)render(performance.now(),true);};
  const pointer=(event:PointerEvent)=>{if(event.pointerType!=='mouse')return;const rect=host.getBoundingClientRect();pointerX=(event.clientX-rect.left)/rect.width-.5;pointerY=(event.clientY-rect.top)/rect.height-.5;};
  const resetPointer=()=>{pointerX=0;pointerY=0;};
  const measureScroll=()=>{scrollFrame=0;scrollTarget=Math.max(-1,Math.min(1,(innerHeight/2-host.getBoundingClientRect().top)/innerHeight));};
  const onScroll=()=>{if(visible&&!scrollFrame)scrollFrame=requestAnimationFrame(measureScroll);};
  const intersection=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)measureScroll();updateLoop();});
  const resizeObserver=new ResizeObserver(resize),stage=host.parentElement!;
  stage.addEventListener('pointermove',pointer,{passive:true});stage.addEventListener('pointerleave',resetPointer);
  window.addEventListener('scroll',onScroll,{passive:true});document.addEventListener('visibilitychange',updateLoop);
  const contextLost=(event:Event)=>{event.preventDefault();renderer.setAnimationLoop(null);host.dataset.scene='fallback';renderer.domElement.style.opacity='0';};
  renderer.domElement.addEventListener('webglcontextlost',contextLost);
  resize();await renderer.compileAsync(scene,camera);render(performance.now(),true);host.dataset.scene='ready';
  resizeObserver.observe(host);intersection.observe(host);
  return {setMotion(enabled){motion=enabled;updateLoop();},dispose(){
    disposed=true;renderer.setAnimationLoop(null);intersection.disconnect();resizeObserver.disconnect();cancelAnimationFrame(scrollFrame);
    stage.removeEventListener('pointermove',pointer);stage.removeEventListener('pointerleave',resetPointer);
    window.removeEventListener('scroll',onScroll);document.removeEventListener('visibilitychange',updateLoop);renderer.domElement.removeEventListener('webglcontextlost',contextLost);
    const textures=new Set<THREE.Texture>(),materials=new Set<THREE.Material>(),geometries=new Set<THREE.BufferGeometry>();
    scene.traverse(object=>{if(object instanceof THREE.Mesh||object instanceof THREE.Sprite){
      if(object instanceof THREE.Mesh)geometries.add(object.geometry);
      (Array.isArray(object.material)?object.material:[object.material]).forEach(material=>{materials.add(material);if('map'in material&&material.map instanceof THREE.Texture)textures.add(material.map);});
    }});
    geometries.forEach(item=>item.dispose());materials.forEach(item=>item.dispose());textures.forEach(texture=>{texture.dispose();if(texture.image instanceof ImageBitmap)texture.image.close();});
    bakedCloud.dispose();renderer.dispose();renderer.domElement.remove();
  }};
}
