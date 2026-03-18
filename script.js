const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Light
const light = new THREE.PointLight(0xffffff, 2, 1000);
light.position.set(0, 0, 0);
scene.add(light);

// Sun
const sunGeometry = new THREE.SphereGeometry(3, 32, 32);
const sunMaterial = new THREE.MeshBasicMaterial({ color: 0xffff00 });
const sun = new THREE.Mesh(sunGeometry, sunMaterial);
scene.add(sun);

// Planet data
const planetData = [
    { name: "Mercury", color: 0xaaaaaa, size: 0.3, distance: 5, speed: 0.04 },
  { name: "Venus", color: 0xffaa00, size: 0.5, distance: 7, speed: 0.015 },
  { name: "Earth", color: 0x2233ff, size: 0.6, distance: 9, speed: 0.01 },
  { name: "Mars", color: 0xff3300, size: 0.4, distance: 11, speed: 0.008 },
  { name: "Jupiter", color: 0xffaa88, size: 1.2, distance: 14, speed: 0.006 },
  { name: "Saturn", color: 0xffddaa, size: 1.0, distance: 17, speed: 0.005 },
  { name: "Uranus", color: 0x66ccff, size: 0.8, distance: 20, speed: 0.004 },
  { name: "Neptune", color: 0x3333ff, size: 0.8, distance: 23, speed: 0.003 }
  
];

const planets = [];
const speeds = {};

// Create planets and sliders
planetData.forEach(data => {
  const geometry = new THREE.SphereGeometry(data.size, 32, 32);
  const material = new THREE.MeshStandardMaterial({ color: data.color });
  const planet = new THREE.Mesh(geometry, material);
  planet.position.x = data.distance;
  scene.add(planet);

  planets.push({ mesh: planet, angle: 0, data });
  speeds[data.name] = data.speed;

  // Create speed slider
  const controlsDiv = document.getElementById("controls");
  const container = document.createElement("div");
  container.className = "slider-container";

  const label = document.createElement("label");
  label.innerText = `${data.name} Speed`;

  const slider = document.createElement("input");
  slider.type = "range";
  slider.min = "0.001";
  slider.max = "0.05";
  slider.step = "0.001";
  slider.value = data.speed;

  slider.oninput = () => {
    speeds[data.name] = parseFloat(slider.value);
  };

  container.appendChild(label);
  container.appendChild(slider);
  controlsDiv.appendChild(container);
});

camera.position.z = 35;

// Animate
function animate() {
  requestAnimationFrame(animate);

  planets.forEach(p => {
    p.angle += speeds[p.data.name];
    p.mesh.position.x = Math.cos(p.angle) * p.data.distance;
    p.mesh.position.z = Math.sin(p.angle) * p.data.distance;
  });

  renderer.render(scene, camera);
}

animate();

// Responsive resize
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
