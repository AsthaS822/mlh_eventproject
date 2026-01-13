import * as THREE from 'three';

// Scene setup
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x202020);

// Camera setup
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 5, 10);
camera.lookAt(0, 0, 0);

// Renderer setup
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

// Lighting
const ambientLight = new THREE.AmbientLight(0x404040, 2); // Soft white light
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
directionalLight.position.set(5, 10, 7.5);
directionalLight.castShadow = true;
scene.add(directionalLight);

// Floor
const planeGeometry = new THREE.PlaneGeometry(20, 20);
const planeMaterial = new THREE.MeshStandardMaterial({ color: 0x808080, side: THREE.DoubleSide });
const floor = new THREE.Mesh(planeGeometry, planeMaterial);
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
scene.add(floor);

// Grid Helper
const gridHelper = new THREE.GridHelper(20, 20);
scene.add(gridHelper);

// Walls (Optional visual boundary)
const wallMaterial = new THREE.MeshStandardMaterial({ color: 0x606060, transparent: true, opacity: 0.5 });
const backWall = new THREE.Mesh(new THREE.PlaneGeometry(20, 10), wallMaterial);
backWall.position.set(0, 5, -10);
backWall.receiveShadow = true;
scene.add(backWall);

// Cube (Player)
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
const cube = new THREE.Mesh(geometry, material);
cube.castShadow = true;
cube.position.y = 0.5; // Sit on floor
scene.add(cube);

// Movement logic
const speed = 0.1;
const keys = {
    ArrowUp: false,
    ArrowDown: false,
    ArrowLeft: false,
    ArrowRight: false,
    KeyW: false,
    KeyA: false,
    KeyS: false,
    KeyD: false
};

window.addEventListener('keydown', (event) => {
    if (keys.hasOwnProperty(event.code)) {
        keys[event.code] = true;
    }
});

window.addEventListener('keyup', (event) => {
    if (keys.hasOwnProperty(event.code)) {
        keys[event.code] = false;
    }
});

function handleInput() {
    if (keys.ArrowUp || keys.KeyW) {
        cube.position.z -= speed;
    }
    if (keys.ArrowDown || keys.KeyS) {
        cube.position.z += speed;
    }
    if (keys.ArrowLeft || keys.KeyA) {
        cube.position.x -= speed;
    }
    if (keys.ArrowRight || keys.KeyD) {
        cube.position.x += speed;
    }

    // Simple boundary check
    const limit = 9.5;
    cube.position.x = Math.max(-limit, Math.min(limit, cube.position.x));
    cube.position.z = Math.max(-limit, Math.min(limit, cube.position.z));
}

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Animation loop
function animate() {
    requestAnimationFrame(animate);

    handleInput();
    
    // Make camera follow cube lightly
    camera.position.x = cube.position.x * 0.3;
    camera.lookAt(cube.position);

    renderer.render(scene, camera);
}

animate();
