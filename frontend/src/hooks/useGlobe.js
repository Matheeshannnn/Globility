import { useEffect, useRef, useCallback } from 'react'
import * as THREE from 'three'

const COUNTRY_COLORS = {
  default: 0x1a1a2e,
  hover: 0x2a2a4e,
  selected: 0x4fffb0,
}

export function useGlobe(canvasRef, onCountryClick) {
  const sceneRef = useRef(null)
  const rendererRef = useRef(null)
  const cameraRef = useRef(null)
  const globeRef = useRef(null)
  const frameRef = useRef(null)
  const isDraggingRef = useRef(false)
  const prevMouseRef = useRef({ x: 0, y: 0 })
  const rotationVelocityRef = useRef({ x: 0, y: 0 })
  const markersRef = useRef([])

  const cleanup = useCallback(() => {
    if (frameRef.current) cancelAnimationFrame(frameRef.current)
    if (rendererRef.current) rendererRef.current.dispose()
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const scene = new THREE.Scene()
    sceneRef.current = scene

    const w = canvas.clientWidth
    const h = canvas.clientHeight
    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 1000)
    camera.position.z = 2.8
    cameraRef.current = camera

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    renderer.setSize(w, h)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    rendererRef.current = renderer

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4)
    scene.add(ambientLight)

    const sunLight = new THREE.DirectionalLight(0xffffff, 1.2)
    sunLight.position.set(5, 3, 5)
    scene.add(sunLight)

    const rimLight = new THREE.DirectionalLight(0x00c8ff, 0.3)
    rimLight.position.set(-5, -2, -3)
    scene.add(rimLight)

    const textureLoader = new THREE.TextureLoader()

    const earthTexture = textureLoader.load(
      'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_atmos_2048.jpg'
    )
    const bumpTexture = textureLoader.load(
      'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_normal_2048.jpg'
    )
    const specularTexture = textureLoader.load(
      'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_specular_2048.jpg'
    )

    const globeGeo = new THREE.SphereGeometry(1, 64, 64)
    const globeMat = new THREE.MeshPhongMaterial({
      map: earthTexture,
      bumpMap: bumpTexture,
      bumpScale: 0.05,
      specularMap: specularTexture,
      specular: new THREE.Color(0x333333),
      shininess: 15,
    })
    const globe = new THREE.Mesh(globeGeo, globeMat)
    scene.add(globe)
    globeRef.current = globe

    const atmosphereGeo = new THREE.SphereGeometry(1.02, 64, 64)
    const atmosphereMat = new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.65 - dot(vNormal, vec3(0, 0, 1.0)), 2.0);
          gl_FragColor = vec4(0.1, 0.6, 1.0, 1.0) * intensity;
        }
      `,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true,
    })
    const atmosphere = new THREE.Mesh(atmosphereGeo, atmosphereMat)
    scene.add(atmosphere)

    const starsGeo = new THREE.BufferGeometry()
    const starCount = 2000
    const starPositions = new Float32Array(starCount * 3)
    for (let i = 0; i < starCount * 3; i++) {
      starPositions[i] = (Math.random() - 0.5) * 300
    }
    starsGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3))
    const starsMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.15, sizeAttenuation: true })
    const stars = new THREE.Points(starsGeo, starsMat)
    scene.add(stars)

    const animate = () => {
      frameRef.current = requestAnimationFrame(animate)

      if (!isDraggingRef.current) {
        globe.rotation.y += 0.001
        rotationVelocityRef.current.x *= 0.95
        rotationVelocityRef.current.y *= 0.95
        globe.rotation.x += rotationVelocityRef.current.x
        globe.rotation.y += rotationVelocityRef.current.y
      }

      renderer.render(scene, camera)
    }
    animate()

    const handleResize = () => {
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', handleResize)

    const handleMouseDown = (e) => {
      isDraggingRef.current = true
      prevMouseRef.current = { x: e.clientX, y: e.clientY }
    }

    const handleMouseMove = (e) => {
      if (!isDraggingRef.current) return
      const dx = e.clientX - prevMouseRef.current.x
      const dy = e.clientY - prevMouseRef.current.y
      rotationVelocityRef.current.y = dx * 0.005
      rotationVelocityRef.current.x = dy * 0.005
      globe.rotation.y += dx * 0.005
      globe.rotation.x += dy * 0.005
      prevMouseRef.current = { x: e.clientX, y: e.clientY }
    }

    const handleMouseUp = () => {
      isDraggingRef.current = false
    }

    const handleClick = (e) => {
      const rect = canvas.getBoundingClientRect()
      const mouse = new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1
      )
      const raycaster = new THREE.Raycaster()
      raycaster.setFromCamera(mouse, camera)
      const intersects = raycaster.intersectObject(globe)

      if (intersects.length > 0) {
        const point = intersects[0].point.clone()
        const localPoint = globe.worldToLocal(point)
        const lat = 90 - (Math.acos(localPoint.y / 1) * 180) / Math.PI
        const lon = ((Math.atan2(localPoint.z, localPoint.x) * 180) / Math.PI + 180) % 360 - 180

        if (onCountryClick) {
          onCountryClick({ lat, lon })
        }
      }
    }

    canvas.addEventListener('mousedown', handleMouseDown)
    canvas.addEventListener('mousemove', handleMouseMove)
    canvas.addEventListener('mouseup', handleMouseUp)
    canvas.addEventListener('click', handleClick)

    return () => {
      cleanup()
      window.removeEventListener('resize', handleResize)
      canvas.removeEventListener('mousedown', handleMouseDown)
      canvas.removeEventListener('mousemove', handleMouseMove)
      canvas.removeEventListener('mouseup', handleMouseUp)
      canvas.removeEventListener('click', handleClick)
    }
  }, [canvasRef, onCountryClick, cleanup])

  const addMarker = useCallback((lat, lon, color = 0x4fffb0) => {
    const globe = globeRef.current
    const scene = sceneRef.current
    if (!globe || !scene) return

    markersRef.current.forEach((m) => scene.remove(m))
    markersRef.current = []

    const phi = ((90 - lat) * Math.PI) / 180
    const theta = ((lon + 180) * Math.PI) / 180

    const x = -(Math.sin(phi) * Math.cos(theta))
    const z = Math.sin(phi) * Math.sin(theta)
    const y = Math.cos(phi)

    const markerGeo = new THREE.SphereGeometry(0.02, 8, 8)
    const markerMat = new THREE.MeshBasicMaterial({ color })
    const marker = new THREE.Mesh(markerGeo, markerMat)
    marker.position.set(x, y, z)
    globe.add(marker)
    markersRef.current.push(marker)

    const ringGeo = new THREE.RingGeometry(0.025, 0.04, 16)
    const ringMat = new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, transparent: true, opacity: 0.6 })
    const ring = new THREE.Mesh(ringGeo, ringMat)
    ring.position.set(x, y, z)
    ring.lookAt(new THREE.Vector3(0, 0, 0))
    globe.add(ring)
    markersRef.current.push(ring)
  }, [])

  return { addMarker }
}
