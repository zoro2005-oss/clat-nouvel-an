import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/animations";

export function FireworksHero() {
  const mountRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount || prefersReducedMotion()) return;
    let disposed = false;
    let cleanup = () => {};
    void import("three").then((THREE) => {
      if (disposed || !mount) return;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(55, mount.clientWidth / mount.clientHeight, 0.1, 100);
      camera.position.z = 7;
      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.setSize(mount.clientWidth, mount.clientHeight);
      mount.appendChild(renderer.domElement);
      const count = window.innerWidth < 768 ? 280 : 680;
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      const palette = [0xff2e93, 0x7c3aed, 0x22d3ee, 0xff7a1a, 0xa3e635].map((c) => new THREE.Color(c));
      for (let i = 0; i < count; i++) {
        const cluster = i % 7;
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.pow(Math.random(), .55) * 2;
        positions[i * 3] = Math.cos(angle) * radius + (cluster % 3 - 1) * 2.6;
        positions[i * 3 + 1] = Math.sin(angle) * radius + (Math.floor(cluster / 3) - .5) * 2.3;
        positions[i * 3 + 2] = (Math.random() - .5) * 2;
        const color = palette[i % palette.length] ?? new THREE.Color(0xff2e93);
        colors.set([color.r, color.g, color.b], i * 3);
      }
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
      const material = new THREE.PointsMaterial({ size: .045, vertexColors: true, transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false });
      const points = new THREE.Points(geometry, material);
      scene.add(points);
      let visible = true;
      let frame = 0;
      const pointer = { x: 0, y: 0 };
      const onPointer = (event: PointerEvent) => { pointer.x = (event.clientX / window.innerWidth - .5) * .35; pointer.y = (event.clientY / window.innerHeight - .5) * .2; };
      const resize = () => { if (!mount.clientWidth || !mount.clientHeight) return; camera.aspect = mount.clientWidth / mount.clientHeight; camera.updateProjectionMatrix(); renderer.setSize(mount.clientWidth, mount.clientHeight); };
      const observer = new IntersectionObserver(([entry]) => { visible = entry?.isIntersecting ?? false; }, { threshold: .05 });
      observer.observe(mount);
      window.addEventListener("pointermove", onPointer);
      window.addEventListener("resize", resize);
      const animate = () => { frame = requestAnimationFrame(animate); if (!visible) return; points.rotation.z += .0007; points.rotation.y += (pointer.x - points.rotation.y) * .02; points.rotation.x += (-pointer.y - points.rotation.x) * .02; const pulse = 1 + Math.sin(performance.now() * .0012) * .025; points.scale.setScalar(pulse); renderer.render(scene, camera); };
      animate();
      cleanup = () => { cancelAnimationFrame(frame); observer.disconnect(); window.removeEventListener("pointermove", onPointer); window.removeEventListener("resize", resize); geometry.dispose(); material.dispose(); renderer.dispose(); renderer.domElement.remove(); };
    });
    return () => { disposed = true; cleanup(); };
  }, []);
  return <div ref={mountRef} className="hero-canvas" aria-hidden="true" />;
}
