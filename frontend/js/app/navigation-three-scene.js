const navigationSceneCanvas = document.querySelector("[data-navigation-three-scene]");

if (navigationSceneCanvas instanceof HTMLCanvasElement) {
  const threeModuleUrl = "https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js";

  import(threeModuleUrl)
    .then((THREE) => {
      if (!navigationSceneCanvas.isConnected) return;

      const renderer = new THREE.WebGLRenderer({
        canvas: navigationSceneCanvas,
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 30);
      camera.position.z = 8;

      const accentGroup = new THREE.Group();
      scene.add(accentGroup);

      const ringMaterial = new THREE.MeshBasicMaterial({
        color: 0x9b48ff,
        transparent: true,
        opacity: 0.23,
        wireframe: true,
      });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.012, 8, 96), ringMaterial);
      ring.position.set(3.35, 0.05, -0.8);
      ring.rotation.set(0.42, 0.65, -0.24);
      accentGroup.add(ring);

      const orbit = new THREE.Mesh(
        new THREE.TorusGeometry(1.42, 0.008, 6, 96),
        new THREE.MeshBasicMaterial({
          color: 0x6138dd,
          transparent: true,
          opacity: 0.17,
          wireframe: true,
        }),
      );
      orbit.position.copy(ring.position);
      orbit.rotation.set(-0.3, 0.4, 0.25);
      accentGroup.add(orbit);

      const particleCount = 100;
      const particlePositions = new Float32Array(particleCount * 3);
      for (let index = 0; index < particleCount; index += 1) {
        particlePositions[index * 3] = (Math.random() - 0.5) * 11;
        particlePositions[index * 3 + 1] = (Math.random() - 0.5) * 2.8;
        particlePositions[index * 3 + 2] = (Math.random() - 0.5) * 3;
      }

      const particleGeometry = new THREE.BufferGeometry();
      particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
      const particles = new THREE.Points(
        particleGeometry,
        new THREE.PointsMaterial({
          color: 0xd5a3ff,
          size: 0.018,
          transparent: true,
          opacity: 0.48,
          sizeAttenuation: true,
        }),
      );
      scene.add(particles);

      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
      let frameId = 0;
      let isVisible = true;

      const resize = () => {
        const { width, height } = navigationSceneCanvas.getBoundingClientRect();
        if (!width || !height) return;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.position.x = width > 720 ? 0 : -0.7;
        camera.updateProjectionMatrix();
        if (reducedMotion.matches) renderer.render(scene, camera);
      };

      const render = (time) => {
        if (!isVisible || document.hidden) {
          frameId = 0;
          return;
        }

        if (!reducedMotion.matches) {
          ring.rotation.y += 0.0007;
          orbit.rotation.x -= 0.00035;
          particles.rotation.y = Math.sin(time * 0.00012) * 0.035;
        }
        renderer.render(scene, camera);
        frameId = reducedMotion.matches ? 0 : window.requestAnimationFrame(render);
      };

      const startRendering = () => {
        if (!frameId && isVisible && !document.hidden) {
          frameId = window.requestAnimationFrame(render);
        }
      };

      const observer = new IntersectionObserver(([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) startRendering();
        else if (frameId) {
          window.cancelAnimationFrame(frameId);
          frameId = 0;
        }
      });
      observer.observe(navigationSceneCanvas);

      const handleVisibilityChange = () => {
        if (document.hidden && frameId) {
          window.cancelAnimationFrame(frameId);
          frameId = 0;
        } else {
          startRendering();
        }
      };

      const handleMotionChange = () => {
        if (reducedMotion.matches && frameId) {
          window.cancelAnimationFrame(frameId);
          frameId = 0;
          renderer.render(scene, camera);
        } else {
          startRendering();
        }
      };

      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(navigationSceneCanvas);
      document.addEventListener("visibilitychange", handleVisibilityChange);
      reducedMotion.addEventListener("change", handleMotionChange);
      resize();
      startRendering();
    })
    .catch((error) => {
      console.error("Could not load the Three.js navigation scene.", error);
    });
}
