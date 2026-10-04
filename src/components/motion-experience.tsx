'use client';

import {useEffect, useRef} from 'react';
import type {Mesh,QuadraticBezierCurve3,Vector3} from 'three';

export function MotionExperience(){
  useEffect(()=>{
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const header=document.querySelector<HTMLElement>('.site-header');
    const updateHeader=()=>header?.classList.toggle('is-scrolled',window.scrollY>24);
    updateHeader();
    window.addEventListener('scroll',updateHeader,{passive:true});

    if(reduced)return()=>window.removeEventListener('scroll',updateHeader);

    let cancelled=false;
    let cleanup=()=>{};
    void Promise.all([import('lenis'),import('gsap'),import('gsap/ScrollTrigger')]).then(([{default:Lenis},{gsap},{ScrollTrigger}])=>{
      if(cancelled)return;
      gsap.registerPlugin(ScrollTrigger);
      const lenis=new Lenis({duration:1.05,smoothWheel:true,wheelMultiplier:.9,touchMultiplier:1.15});
      const onScroll=()=>ScrollTrigger.update();
      lenis.on('scroll',onScroll);
      let frame=0;
      const raf=(time:number)=>{lenis.raf(time);frame=requestAnimationFrame(raf)};
      frame=requestAnimationFrame(raf);

      const revealTargets=gsap.utils.toArray<HTMLElement>([
        'main .section-heading',
        'main .page-intro-copy',
        'main .service-card',
        'main .service-showcase-card',
        'main .package-card',
        'main .offer-card',
        'main .story-card',
        'main .content-block',
        'main .aside-panel',
        'main .location-card'
      ].join(','));

      revealTargets.forEach((element,index)=>{
        gsap.fromTo(element,{autoAlpha:0,y:24},{
          autoAlpha:1,
          y:0,
          duration:.78,
          delay:(index%4)*.035,
          ease:'power3.out',
          clearProps:'transform,opacity,visibility',
          scrollTrigger:{trigger:element,start:'top 91%',once:true}
        });
      });

      gsap.fromTo('.site-header .brand',{autoAlpha:0,x:-14},{autoAlpha:1,x:0,duration:.7,ease:'power3.out'});
      gsap.fromTo('.desktop-nav a',{autoAlpha:0,y:-9},{autoAlpha:1,y:0,duration:.55,stagger:.055,ease:'power3.out'});

      cleanup=()=>{
        cancelAnimationFrame(frame);
        lenis.off('scroll',onScroll);
        lenis.destroy();
        ScrollTrigger.getAll().forEach(trigger=>trigger.kill());
      };
    });

    return()=>{
      cancelled=true;
      cleanup();
      window.removeEventListener('scroll',updateHeader);
    };
  },[]);

  return null;
}

export function FooterJourneyScene(){
  const host=useRef<HTMLDivElement>(null);

  useEffect(()=>{
    const container=host.current;
    if(!container)return;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let disposed=false;
    let destroy=()=>{};

    void import('three').then(THREE=>{
      if(disposed||!container)return;
      const scene=new THREE.Scene();
      const camera=new THREE.PerspectiveCamera(42,1,.1,100);
      camera.position.set(0,0,7);
      const renderer=new THREE.WebGLRenderer({alpha:true,antialias:!matchMedia('(max-width: 700px)').matches,powerPreference:'high-performance'});
      renderer.setClearColor(0x012147,0);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio,matchMedia('(max-width: 700px)').matches?1.2:1.5));
      container.appendChild(renderer.domElement);

      const world=new THREE.Group();
      world.position.set(1.75,.05,0);
      scene.add(world);

      const globe=new THREE.Mesh(
        new THREE.SphereGeometry(1.7,24,18),
        new THREE.MeshBasicMaterial({color:0x7894b7,wireframe:true,transparent:true,opacity:.15})
      );
      globe.rotation.z=-.18;
      world.add(globe);

      const halo=new THREE.Mesh(
        new THREE.SphereGeometry(1.78,32,24),
        new THREE.MeshBasicMaterial({color:0x2e3092,transparent:true,opacity:.09,side:THREE.BackSide})
      );
      world.add(halo);

      const starPositions=new Float32Array(210*3);
      for(let i=0;i<starPositions.length;i+=3){
        starPositions[i]=(Math.random()-.5)*12;
        starPositions[i+1]=(Math.random()-.5)*6;
        starPositions[i+2]=(Math.random()-.5)*4-1;
      }
      const starGeometry=new THREE.BufferGeometry();
      starGeometry.setAttribute('position',new THREE.BufferAttribute(starPositions,3));
      const stars=new THREE.Points(starGeometry,new THREE.PointsMaterial({color:0xe8c66e,size:.018,transparent:true,opacity:.48}));
      scene.add(stars);

      const routePairs:[Vector3,Vector3][]=[
        [new THREE.Vector3(-1.3,.7,.9),new THREE.Vector3(1.1,-.35,1.2)],
        [new THREE.Vector3(-.75,-1.05,1.05),new THREE.Vector3(.9,.95,1.05)],
        [new THREE.Vector3(-1.45,-.1,.75),new THREE.Vector3(.25,1.35,.82)],
        [new THREE.Vector3(-.1,-1.45,.7),new THREE.Vector3(1.4,.22,.72)]
      ];
      const travellers:{mesh:Mesh;curve:QuadraticBezierCurve3;offset:number;speed:number}[]=[];
      routePairs.forEach(([start,end],index)=>{
        const midpoint=start.clone().add(end).multiplyScalar(.5).normalize().multiplyScalar(2.45);
        midpoint.z=1.45;
        const curve=new THREE.QuadraticBezierCurve3(start,midpoint,end);
        const geometry=new THREE.BufferGeometry().setFromPoints(curve.getPoints(48));
        const line=new THREE.Line(geometry,new THREE.LineBasicMaterial({color:index%2?0xbc9544:0xe8c66e,transparent:true,opacity:.5}));
        world.add(line);
        const mesh=new THREE.Mesh(new THREE.SphereGeometry(.045,10,10),new THREE.MeshBasicMaterial({color:0xffe39a}));
        world.add(mesh);
        travellers.push({mesh,curve,offset:index*.23,speed:.035+index*.006});
      });

      let visible=false;
      let pointerX=0;
      let pointerY=0;
      const clock=new THREE.Clock();
      const pointer=(event:PointerEvent)=>{
        const rect=container.getBoundingClientRect();
        pointerX=((event.clientX-rect.left)/rect.width-.5)*.18;
        pointerY=((event.clientY-rect.top)/rect.height-.5)*.12;
      };
      const resize=()=>{
        const width=container.clientWidth;
        const height=container.clientHeight;
        renderer.setSize(width,height,false);
        camera.aspect=width/Math.max(height,1);
        camera.updateProjectionMatrix();
        world.position.x=width<760?.45:1.75;
      };
      const render=()=>{
        const elapsed=clock.getElapsedTime();
        world.rotation.y+=(pointerX-world.rotation.y)*.025;
        world.rotation.x+=(-pointerY-world.rotation.x)*.025;
        globe.rotation.y=elapsed*.035;
        stars.rotation.y=elapsed*.004;
        travellers.forEach(item=>item.mesh.position.copy(item.curve.getPoint((elapsed*item.speed+item.offset)%1)));
        renderer.render(scene,camera);
      };
      const observer=new IntersectionObserver(entries=>{
        visible=entries[0]?.isIntersecting??false;
        renderer.setAnimationLoop(visible&&!reduced?render:null);
        if(visible&&reduced)render();
      },{rootMargin:'160px'});
      observer.observe(container);
      container.addEventListener('pointermove',pointer,{passive:true});
      window.addEventListener('resize',resize,{passive:true});
      resize();
      render();

      destroy=()=>{
        observer.disconnect();
        container.removeEventListener('pointermove',pointer);
        window.removeEventListener('resize',resize);
        renderer.setAnimationLoop(null);
        scene.traverse(object=>{
          if(object instanceof THREE.Mesh||object instanceof THREE.Line||object instanceof THREE.Points){
            object.geometry.dispose();
            const material=object.material;
            if(Array.isArray(material))material.forEach(item=>item.dispose());else material.dispose();
          }
        });
        renderer.dispose();
        renderer.domElement.remove();
      };
    });

    return()=>{disposed=true;destroy()};
  },[]);

  return <div ref={host} className="footer-journey-scene" aria-hidden="true"/>;
}
