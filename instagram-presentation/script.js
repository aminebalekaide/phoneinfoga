// Three.js Scene Setup
let scene, camera, renderer, particles, particleGeometry, particleMaterial;
let cubes = [];
let currentSlide = 0;
const totalSlides = 7;

function init() {
    // Scene
    scene = new THREE.Scene();
    
    // Camera
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 30;
    
    // Renderer
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    document.getElementById('canvas-container').appendChild(renderer.domElement);
    
    // Create Instagram-themed 3D objects
    createInstagramCubes();
    createParticles();
    createFloatingShapes();
    
    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    
    const pointLight1 = new THREE.PointLight(0xf09433, 2, 100);
    pointLight1.position.set(10, 10, 10);
    scene.add(pointLight1);
    
    const pointLight2 = new THREE.PointLight(0xbc1888, 2, 100);
    pointLight2.position.set(-10, -10, 10);
    scene.add(pointLight2);
    
    // Initialize slide indicators
    initSlideIndicators();
    
    // Animation loop
    animate();
    
    // Handle window resize
    window.addEventListener('resize', onWindowResize, false);
}

function createInstagramCubes() {
    const geometry = new THREE.BoxGeometry(2, 2, 2);
    const colors = [0xf09433, 0xe6683c, 0xdc2743, 0xcc2366, 0xbc1888];
    
    for (let i = 0; i < 15; i++) {
        const material = new THREE.MeshPhongMaterial({
            color: colors[i % colors.length],
            transparent: true,
            opacity: 0.7,
            shininess: 100
        });
        
        const cube = new THREE.Mesh(geometry, material);
        
        // Random position
        cube.position.x = (Math.random() - 0.5) * 50;
        cube.position.y = (Math.random() - 0.5) * 50;
        cube.position.z = (Math.random() - 0.5) * 50;
        
        // Random rotation
        cube.rotation.x = Math.random() * Math.PI;
        cube.rotation.y = Math.random() * Math.PI;
        
        // Random scale
        const scale = Math.random() * 1.5 + 0.5;
        cube.scale.set(scale, scale, scale);
        
        scene.add(cube);
        cubes.push(cube);
    }
}

function createParticles() {
    particleGeometry = new THREE.BufferGeometry();
    const particleCount = 1000;
    const positions = new Float32Array(particleCount * 3);
    
    for (let i = 0; i < particleCount * 3; i++) {
        positions[i] = (Math.random() - 0.5) * 100;
    }
    
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    
    particleMaterial = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.3,
        transparent: true,
        opacity: 0.6
    });
    
    particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);
}

function createFloatingShapes() {
    // Create torus (ring shape - like Instagram logo)
    const torusGeometry = new THREE.TorusGeometry(3, 0.5, 16, 100);
    const torusMaterial = new THREE.MeshPhongMaterial({
        color: 0xf09433,
        transparent: true,
        opacity: 0.5,
        shininess: 100
    });
    const torus = new THREE.Mesh(torusGeometry, torusMaterial);
    torus.position.set(-15, 10, -20);
    scene.add(torus);
    cubes.push(torus);
    
    // Create sphere
    const sphereGeometry = new THREE.SphereGeometry(2, 32, 32);
    const sphereMaterial = new THREE.MeshPhongMaterial({
        color: 0xdc2743,
        transparent: true,
        opacity: 0.6,
        shininess: 100
    });
    const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
    sphere.position.set(15, -10, -15);
    scene.add(sphere);
    cubes.push(sphere);
    
    // Create octahedron
    const octaGeometry = new THREE.OctahedronGeometry(2.5);
    const octaMaterial = new THREE.MeshPhongMaterial({
        color: 0xbc1888,
        transparent: true,
        opacity: 0.6,
        shininess: 100
    });
    const octa = new THREE.Mesh(octaGeometry, octaMaterial);
    octa.position.set(0, 15, -25);
    scene.add(octa);
    cubes.push(octa);
}

function animate() {
    requestAnimationFrame(animate);
    
    // Rotate cubes
    cubes.forEach((cube, index) => {
        cube.rotation.x += 0.005 + (index * 0.0001);
        cube.rotation.y += 0.005 + (index * 0.0001);
        
        // Floating animation
        cube.position.y += Math.sin(Date.now() * 0.001 + index) * 0.01;
    });
    
    // Rotate particles
    if (particles) {
        particles.rotation.y += 0.0005;
        particles.rotation.x += 0.0002;
    }
    
    // Camera movement based on slide
    const targetZ = 30 - (currentSlide * 2);
    camera.position.z += (targetZ - camera.position.z) * 0.05;
    
    renderer.render(scene, camera);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

function initSlideIndicators() {
    const indicatorContainer = document.getElementById('slideIndicator');
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('div');
        dot.className = 'indicator-dot';
        if (i === 0) dot.classList.add('active');
        indicatorContainer.appendChild(dot);
    }
}

function updateSlideIndicators() {
    const dots = document.querySelectorAll('.indicator-dot');
    dots.forEach((dot, index) => {
        if (index === currentSlide) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

function showSlide(slideIndex) {
    const slides = document.querySelectorAll('.slide-content');
    
    // Hide all slides
    slides.forEach(slide => {
        slide.classList.remove('active');
    });
    
    // Show current slide
    slides[slideIndex].classList.add('active');
    
    // Update navigation buttons
    document.getElementById('prevBtn').disabled = slideIndex === 0;
    document.getElementById('nextBtn').disabled = slideIndex === totalSlides - 1;
    
    // Update indicators
    updateSlideIndicators();
    
    // Change particle colors based on slide
    updateParticleColors(slideIndex);
}

function updateParticleColors(slideIndex) {
    const colors = [
        0xf09433, // Orange
        0xe6683c, // Orange-red
        0xdc2743, // Red
        0xcc2366, // Pink-red
        0x4ade80, // Green (for advantages)
        0xf87171, // Red (for disadvantages)
        0xffd700  // Gold (for conclusion)
    ];
    
    if (particleMaterial) {
        particleMaterial.color.setHex(colors[slideIndex]);
    }
}

function nextSlide() {
    if (currentSlide < totalSlides - 1) {
        currentSlide++;
        showSlide(currentSlide);
    }
}

function previousSlide() {
    if (currentSlide > 0) {
        currentSlide--;
        showSlide(currentSlide);
    }
}

// Keyboard navigation
document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        nextSlide();
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        previousSlide();
    }
});

// Touch/swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (event) => {
    touchStartX = event.changedTouches[0].screenX;
});

document.addEventListener('touchend', (event) => {
    touchEndX = event.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    if (touchEndX < touchStartX - 50) {
        nextSlide();
    }
    if (touchEndX > touchStartX + 50) {
        previousSlide();
    }
}

// Initialize when page loads
window.addEventListener('load', init);
