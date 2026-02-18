import { useState } from 'react'
import FloatingParticles from './FloatingParticles'

export default function EnvelopePage({ onDraw }) {
    const [phase, setPhase] = useState('idle') // 'idle' | 'shaking' | 'opening' | 'done'

    const handleClick = () => {
        if (phase !== 'idle') return

        setPhase('shaking')
        setTimeout(() => {
            setPhase('opening')
            setTimeout(() => {
                setPhase('done')
                setTimeout(() => {
                    onDraw()
                }, 600)
            }, 800)
        }, 1000)
    }

    return (
        <div className="page envelope-page">
            <FloatingParticles />
            <div className="envelope-content">
                <div className="greeting">
                    <h1 className="greeting-name">Hạnh à,</h1>
                    <p className="subtitle">🎊 Chúc Mừng Năm Mới 2026 🎊</p>
                    <p className="greeting-sub">Nhấn vào phong bì để bốc lì xì! 🎁</p>
                </div>

                <div className="envelope-area">
                    <button
                        className={`envelope-btn phase-${phase}`}
                        onClick={handleClick}
                        disabled={phase !== 'idle'}
                        id="envelope-btn"
                        aria-label="Bốc lì xì"
                    >
                        <div className="envelope-wrapper">
                            <div className="env-body">
                                <div className="env-flap" />
                                <div className="env-front">
                                    <div className="env-pattern">
                                        <span className="env-symbol">🧧</span>
                                        <div className="env-ornament">
                                            <span>福</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {(phase === 'opening' || phase === 'done') && (
                                <div className="money-burst">
                                    <span>💰</span>
                                    <span>✨</span>
                                    <span>🎊</span>
                                </div>
                            )}
                        </div>
                    </button>

                    {phase === 'idle' && (
                        <p className="tap-hint">👆 Nhấn vào phong bì</p>
                    )}
                    {phase === 'shaking' && (
                        <p className="tap-hint anim-pulse">🎲 Đang lắc lì xì...</p>
                    )}
                    {phase === 'opening' && (
                        <p className="tap-hint anim-pulse">✨ Mở phong bì...</p>
                    )}
                </div>


            </div>
        </div>
    )
}
