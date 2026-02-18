import { useEffect, useRef } from 'react'

export default function FloatingParticles() {
    const containerRef = useRef(null)

    useEffect(() => {
        const container = containerRef.current
        if (!container) return

        const symbols = ['🧧', '🌸', '🌺', '⭐', '✨', '🎊', '🏮', '💰', '🌟', '🎆']
        const particles = []

        for (let i = 0; i < 18; i++) {
            const el = document.createElement('div')
            el.className = 'particle'
            el.textContent = symbols[Math.floor(Math.random() * symbols.length)]
            el.style.cssText = `
        left: ${Math.random() * 100}%;
        animation-delay: ${Math.random() * 8}s;
        animation-duration: ${6 + Math.random() * 6}s;
        font-size: ${14 + Math.random() * 20}px;
        opacity: ${0.3 + Math.random() * 0.5};
      `
            container.appendChild(el)
            particles.push(el)
        }

        return () => {
            particles.forEach(p => p.remove())
        }
    }, [])

    return <div ref={containerRef} className="particles-container" aria-hidden="true" />
}
