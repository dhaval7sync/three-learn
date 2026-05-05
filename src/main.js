import './style.css';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import GUI from 'lil-gui';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth/window.innerHeight,
  0.1,
  1000
);

scene.add(camera);
scene.background = new THREE.Color(0x000000); // black

// Ambient light (soft global light)
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

// Directional light (like sunlight)
const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(2, 3, 4);
scene.add(directionalLight);

// Point Light
// const pointLight = new THREE.PointLight(0xffffff, 1, 10);
// pointLight.position.set(2, 2, 2);
// scene.add(pointLight);

// Point Light Helper
// const pointLightHelper = new THREE.PointLightHelper(pointLight, 0.5);
// scene.add(pointLightHelper);

// Light Helper
// const helper = new THREE.DirectionalLightHelper(directionalLight, 1);
// scene.add(helper);

// Geometry
const geometry = new THREE.BoxGeometry(1,1,1);

// const geometry = new THREE.BufferGeometry();
// const vertices = new Float32Array( [ -1.0, -1.0,  1.0, 1.0, -1.0,  1.0, 1.0,  1.0,  1.0, 1.0,  1.0,  1.0, -1.0,  1.0,  1.0, -1.0, -1.0,  1.0 ] );
// geometry.setAttribute( 'position', new THREE.BufferAttribute( vertices, 3 ) );

// const geometry = new THREE.CapsuleGeometry( 1, 2, 4, 8, 1 );


// Meterial
// const material = new THREE.MeshBasicMaterial({color: 'red', wireframe: true});
// const material = new THREE.MeshBasicMaterial({color: 'red', wireframe: false});
// const material = new THREE.MeshBasicMaterial({color: 'red', wireframe: true, side: THREE.DoubleSide});

const loader = new THREE.TextureLoader();
const texture = await loader.loadAsync( '/texture.jpg' );
const material = new THREE.MeshStandardMaterial( { map:texture, roughness: 0.5, metalness: 0.1 } );


const mesh = new THREE.Mesh(geometry,material);

scene.add(mesh);

camera.position.z = 3;

const canvas = document.querySelector('#draw');
const renderer = new THREE.WebGLRenderer({canvas:canvas , antialias: true});
renderer.setSize( window.innerWidth , window.innerHeight );

// Orbit Controls
const controls = new OrbitControls(camera, renderer.domElement);

// for smoothness in Orbit Controls
controls.enableDamping = true;

// for auto rotate
controls.autoRotate = true;

// auto rotate speed
controls.autoRotateSpeed = 2.0;

controls.dampingFactor = 0.01;

const clock = new THREE.Clock();

const gui = new GUI();
const params = {
  speed: 2
};

params.color = '#ffffff';

gui.addColor(params, 'color').onChange(() => {
  material.color.set(params.color);
});

gui.add(params, 'speed', 0, 5, 0.1);

const lightFolder = gui.addFolder('Lights');

lightFolder.add(ambientLight, 'intensity', 0, 2, 0.1);
lightFolder.add(directionalLight, 'intensity', 0, 3, 0.1);

gui.add(material, 'wireframe');
// gui.hide();

function animate() { 
  window.requestAnimationFrame(animate);
  mesh.rotation.x = clock.getElapsedTime() * params.speed;

  controls.update();

  renderer.render(scene,camera);
}
animate();

// ✅ handle resize
window.addEventListener('resize', () => {
  renderer.setSize(window.innerWidth, window.innerHeight);

  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
});