import React from 'react';
import {AbsoluteFill, Composition, registerRoot, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
const Scene = () => {
 const f = useCurrentFrame();
 return <AbsoluteFill style={{backgroundColor:'#132137'}}>
 <ThreeCanvas width={360} height={640} camera={{position:[4,3,6],fov:40}} shadows>
 <color attach="background" args={['#132137']}/>
 <ambientLight intensity={0.7}/>
 <directionalLight position={[4,7,3]} intensity={3} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024}/>
 <mesh rotation={[0.2,f/30,0.1]} castShadow position={[0,0.8,0]}>
 <torusKnotGeometry args={[0.7,0.25,96,24]}/><meshStandardMaterial color="#ff6fa5" metalness={0.35} roughness={0.28}/>
 </mesh>
 <mesh rotation={[-Math.PI/2,0,0]} receiveShadow><planeGeometry args={[30,30]}/><meshStandardMaterial color="#33465e"/></mesh>
 </ThreeCanvas>
 </AbsoluteFill>;
};
const Root = () => <Composition id="Smoke3D" component={Scene} durationInFrames={60} fps={30} width={360} height={640}/>;
registerRoot(Root);
