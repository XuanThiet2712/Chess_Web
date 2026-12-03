setLoad();coordsInit();applyUi();pfLoad();pfRender();hsLoad();licLoad().then(vipRefresh);lbInit().then(donorsInit);lobbyConnect();
S=init();build();
(function loop(){requestAnimationFrame(loop);for(const o of COORDS)o.spin.rotation.y=camA;perfTick();const T=performance.now()/1000;
 for(const q in PM){const g=PM[q],b=g.userData.bar;g.userData.body.position.y=Math.sin(T*2+q*1.7)*.012;if(g.userData.spin)g.userData.spin.rotation.y=camA-g.rotation.y;if(b)b.quaternion.copy(g.quaternion).invert().multiply(cam.quaternion)}camA+=(tA-camA)*.1;camE+=(tE-camE)*.1;camR+=(tR-camR)*.1;
 cam.position.set(camR*Math.sin(camA)*Math.cos(camE),camR*Math.sin(camE),camR*Math.cos(camA)*Math.cos(camE));
 if(shake>0){cam.position.x+=(Math.random()-.5)*shake;cam.position.y+=(Math.random()-.5)*shake;shake*=.9;if(shake<.01)shake=0}
 cam.lookAt(0,0,0);
 for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.v.y-=.2;p.position.addScaledVector(p.v,.016);p.life-=.025;p.scale.setScalar(Math.max(.01,p.life));if(p.life<=0){sc.remove(p);parts.splice(i,1)}}
 R.render(sc,cam)})();
