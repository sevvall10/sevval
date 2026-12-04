/* Enhanced 3D Universe, Particle Physics & Cinematic Interactions */

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // --------------------------------------------------------------------------
  // 1. Custom Interactive Cursor Follower with Trailing Glow
  // --------------------------------------------------------------------------
  const cursorGlow = document.getElementById("cursorGlow");
  const cursorDot = document.getElementById("cursorDot");

  if (!prefersReducedMotion && cursorGlow && cursorDot) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let glowX = mouseX;
    let glowY = mouseY;

    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    });

    function updateCursor() {
      glowX += (mouseX - glowX) * 0.12;
      glowY += (mouseY - glowY) * 0.12;

      cursorGlow.style.left = `${glowX}px`;
      cursorGlow.style.top = `${glowY}px`;

      requestAnimationFrame(updateCursor);
    }
    updateCursor();

    // Hover effect on clickable elements
    const hoverElements = document.querySelectorAll("a, button, .interest-card-3d, .mascot-img-3d");
    hoverElements.forEach((el) => {
      el.addEventListener("mouseenter", () => {
        cursorGlow.style.width = "620px";
        cursorGlow.style.height = "620px";
        cursorGlow.style.background = "radial-gradient(circle, rgba(217, 56, 41, 0.28) 0%, rgba(31, 122, 140, 0.15) 50%, transparent 70%)";
      });
      el.addEventListener("mouseleave", () => {
        cursorGlow.style.width = "480px";
        cursorGlow.style.height = "480px";
        cursorGlow.style.background = "radial-gradient(circle, rgba(217, 56, 41, 0.15) 0%, rgba(31, 122, 140, 0.08) 40%, transparent 70%)";
      });
    });
  }

  // --------------------------------------------------------------------------
  // 2. Three.js 3D Floating Iznik Crystals & Particle Constellations
  // --------------------------------------------------------------------------
  if (!prefersReducedMotion && typeof THREE !== "undefined") {
    const canvas = document.getElementById("webgl-canvas");
    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 28;

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const redLight = new THREE.PointLight(0xd93829, 3.5, 80);
    redLight.position.set(25, 20, 20);
    scene.add(redLight);

    const blueLight = new THREE.PointLight(0x1f7a8c, 3.0, 80);
    blueLight.position.set(-25, -15, 15);
    scene.add(blueLight);

    const goldLight = new THREE.PointLight(0xf6ebdd, 2.0, 70);
    goldLight.position.set(0, 30, 10);
    scene.add(goldLight);

    // Group for 3D geometric crystals
    const objectsGroup = new THREE.Group();
    scene.add(objectsGroup);

    const geometries = [
      new THREE.IcosahedronGeometry(1.3, 0),
      new THREE.OctahedronGeometry(1.5, 0),
      new THREE.TetrahedronGeometry(1.4, 0),
      new THREE.DodecahedronGeometry(1.2, 0),
      new THREE.TorusGeometry(1.1, 0.3, 16, 32)
    ];

    const materials = [
      new THREE.MeshStandardMaterial({
        color: 0xd93829,
        roughness: 0.2,
        metalness: 0.8,
        emissive: 0x3d0b07,
        emissiveIntensity: 0.4
      }),
      new THREE.MeshStandardMaterial({
        color: 0x1f7a8c,
        roughness: 0.15,
        metalness: 0.85,
        emissive: 0x052026,
        emissiveIntensity: 0.4
      }),
      new THREE.MeshStandardMaterial({
        color: 0xf6ebdd,
        roughness: 0.25,
        metalness: 0.5,
        emissive: 0x24201a,
        emissiveIntensity: 0.3
      }),
      new THREE.MeshStandardMaterial({
        color: 0x133c6e,
        roughness: 0.2,
        metalness: 0.9,
        wireframe: true
      })
    ];

    const meshes = [];
    const count = 42;

    for (let i = 0; i < count; i++) {
      const geom = geometries[Math.floor(Math.random() * geometries.length)];
      const mat = materials[Math.floor(Math.random() * materials.length)];
      const mesh = new THREE.Mesh(geom, mat);

      mesh.position.x = (Math.random() - 0.5) * 65;
      mesh.position.y = (Math.random() - 0.5) * 65;
      mesh.position.z = (Math.random() - 0.5) * 45 - 5;

      mesh.rotation.x = Math.random() * Math.PI;
      mesh.rotation.y = Math.random() * Math.PI;

      const s = 0.5 + Math.random() * 1.2;
      mesh.scale.set(s, s, s);

      mesh.userData = {
        rx: (Math.random() - 0.5) * 0.016,
        ry: (Math.random() - 0.5) * 0.016,
        rz: (Math.random() - 0.5) * 0.012,
        baseY: mesh.position.y,
        speed: 0.001 + Math.random() * 0.003
      };

      objectsGroup.add(mesh);
      meshes.push(mesh);
    }

    // Floating Stardust Particles
    const particleCount = 200;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 80;
      particlePositions[i + 1] = (Math.random() - 0.5) * 80;
      particlePositions[i + 2] = (Math.random() - 0.5) * 50;
    }

    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));

    const particleMaterial = new THREE.PointsMaterial({
      color: 0xf6ebdd,
      size: 0.25,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending
    });

    const particleSystem = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particleSystem);

    // Mouse coordinates in 3D
    let normMouseX = 0;
    let normMouseY = 0;
    let scrollYOffset = 0;

    window.addEventListener("mousemove", (e) => {
      normMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      normMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    window.addEventListener("scroll", () => {
      const scrollY = window.scrollY;
      const maxScroll = document.body.scrollHeight - window.innerHeight;
      const scrollFraction = maxScroll > 0 ? scrollY / maxScroll : 0;
      scrollYOffset = -scrollFraction * 24;
    });

    window.addEventListener("resize", () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    const clock = new THREE.Clock();

    function render3D() {
      requestAnimationFrame(render3D);
      const elapsed = clock.getElapsedTime();

      // Camera responds smoothly to mouse and scroll
      camera.position.x += (normMouseX * 5 - camera.position.x) * 0.05;
      camera.position.y += (scrollYOffset - normMouseY * 3 - camera.position.y) * 0.05;
      camera.lookAt(0, camera.position.y * 0.45, 0);

      // Rotate crystals
      meshes.forEach((mesh) => {
        mesh.rotation.x += mesh.userData.rx;
        mesh.rotation.y += mesh.userData.ry;
        mesh.rotation.z += mesh.userData.rz;
        mesh.position.y = mesh.userData.baseY + Math.sin(elapsed * 1.8 + mesh.position.x) * 1.4;
      });

      objectsGroup.rotation.y = elapsed * 0.035;
      particleSystem.rotation.y = elapsed * 0.02;

      renderer.render(scene, camera);
    }
    render3D();
  }

  // --------------------------------------------------------------------------
  // 3. GSAP 3 & ScrollTrigger Animations
  // --------------------------------------------------------------------------
  if (!prefersReducedMotion && typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);

    // Cover Section 3D Entrance
    gsap.from(".hero-badge", {
      opacity: 0,
      scale: 0.6,
      duration: 1.1,
      ease: "back.out(1.8)",
      delay: 0.2
    });

    gsap.from(".hero-title", {
      opacity: 0,
      y: 70,
      rotationX: 25,
      duration: 1.4,
      ease: "power3.out",
      delay: 0.4
    });

    gsap.from(".hero-intro", {
      opacity: 0,
      y: 40,
      duration: 1.2,
      ease: "power3.out",
      delay: 0.7
    });

    gsap.from(".hero-actions", {
      opacity: 0,
      y: 30,
      scale: 0.9,
      duration: 1.0,
      ease: "power2.out",
      delay: 0.9
    });

    // Parallax background on scroll
    gsap.to(".cover-bg-wrap", {
      scrollTrigger: {
        trigger: "#cover",
        start: "top top",
        end: "bottom top",
        scrub: true
      },
      y: 160,
      scale: 1.18
    });

    // About Section Scroll Reveal
    gsap.from("#about .section-eyebrow, #about .section-heading", {
      scrollTrigger: {
        trigger: "#about",
        start: "top 75%",
        toggleActions: "play none none reverse"
      },
      opacity: 0,
      y: 45,
      duration: 1.0,
      ease: "power2.out"
    });

    gsap.from("#about .mascot-img-3d", {
      scrollTrigger: {
        trigger: "#about",
        start: "top 75%",
        toggleActions: "play none none reverse"
      },
      opacity: 0,
      scale: 0.65,
      rotationY: -35,
      duration: 1.5,
      ease: "power3.out"
    });

    gsap.from("#about .glass-card-3d", {
      scrollTrigger: {
        trigger: "#about",
        start: "top 70%",
        toggleActions: "play none none reverse"
      },
      opacity: 0,
      y: 50,
      duration: 1.2,
      ease: "power2.out"
    });

    // Interests Section 3D Card Cascade
    gsap.from("#interests .section-eyebrow, #interests .section-heading", {
      scrollTrigger: {
        trigger: "#interests",
        start: "top 75%",
        toggleActions: "play none none reverse"
      },
      opacity: 0,
      y: 45,
      duration: 1.0,
      ease: "power2.out"
    });

    gsap.from("#interests .interest-card-3d", {
      scrollTrigger: {
        trigger: "#interests",
        start: "top 70%",
        toggleActions: "play none none reverse"
      },
      opacity: 0,
      y: 90,
      rotationX: 30,
      stagger: 0.22,
      duration: 1.3,
      ease: "power3.out"
    });

    // Contact Section Reveal
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      gsap.from("#contact .contact-container", {
        scrollTrigger: {
          trigger: "#contact",
          start: "top 80%",
          toggleActions: "play none none reverse"
        },
        opacity: 0,
        y: 60,
        rotationX: 20,
        duration: 1.2,
        ease: "power3.out"
      });
    }

    // ------------------------------------------------------------------------
    // 4. Interactive 3D Cursor Tilt Physics for Interest Cards
    // ------------------------------------------------------------------------
    const cardElements = document.querySelectorAll(".interest-card-3d");

    cardElements.forEach((card) => {
      const inner = card.querySelector(".card-inner-3d");

      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -26;
        const rotateY = ((x - centerX) / centerX) * 26;

        gsap.to(inner, {
          rotationX: rotateX,
          rotationY: rotateY,
          transformPerspective: 1100,
          scale: 1.07,
          ease: "power1.out",
          duration: 0.25
        });
      });

      card.addEventListener("mouseleave", () => {
        gsap.to(inner, {
          rotationX: 0,
          rotationY: 0,
          scale: 1,
          ease: "power2.out",
          duration: 0.7
        });
      });
    });

    // ------------------------------------------------------------------------
    // 5. Mascot Cat Interactive 3D Orbiting & Drag Effect
    // ------------------------------------------------------------------------
    const mascot = document.querySelector(".mascot-img-3d");
    const stage = document.querySelector(".stage-3d");

    if (mascot && stage) {
      // Floating animation
      gsap.to(mascot, {
        y: -20,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      stage.addEventListener("mousemove", (e) => {
        const rect = stage.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        gsap.to(mascot, {
          rotationY: x * 50,
          rotationX: -y * 35,
          scale: 1.05,
          ease: "power1.out",
          duration: 0.25
        });
      });

      stage.addEventListener("mouseleave", () => {
        gsap.to(mascot, {
          rotationY: 0,
          rotationX: 0,
          scale: 1,
          ease: "power2.out",
          duration: 0.8
        });
      });
    }
  }
});