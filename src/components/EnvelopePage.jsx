import { useState, useEffect, useRef } from 'react'
import FloatingParticles from './FloatingParticles'

// Số tiền hiển thị khi rolling (100k - 500k, bước 50k)
const ROLL_AMOUNTS = [100000, 150000, 200000, 250000, 300000, 350000, 400000]

function formatMoney(amount) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND',
    }).format(amount)
}

export default function EnvelopePage({ onDraw, onStartRoll }) {
    // phase: 'idle' | 'rolling' | 'stopping' | 'done'
    const [phase, setPhase] = useState('idle')
    const [displayAmount, setDisplayAmount] = useState(null)
    const rollIntervalRef = useRef(null)
    const finalAmountRef = useRef(null) // kết quả thực, tính trước khi rolling

    // Khi rolling: random số liên tục mỗi 80ms
    useEffect(() => {
        if (phase === 'rolling') {
            rollIntervalRef.current = setInterval(() => {
                const idx = Math.floor(Math.random() * ROLL_AMOUNTS.length)
                setDisplayAmount(ROLL_AMOUNTS[idx])
            }, 80)
        } else {
            clearInterval(rollIntervalRef.current)
        }
        return () => clearInterval(rollIntervalRef.current)
    }, [phase])

    const handleClick = () => {
        if (phase === 'idle') {
            // Lần bấm 1: tính kết quả trước, rồi bắt đầu rolling
            finalAmountRef.current = onStartRoll()
            setPhase('rolling')
        } else if (phase === 'rolling') {
            // Lần bấm 2: dừng lại → hiện số thực → chuyển trang
            const stopAt = new Date().toISOString()
            setPhase('stopping')
            clearInterval(rollIntervalRef.current)
            // Hiển thị đúng số thực ngay khi dừng
            setDisplayAmount(finalAmountRef.current)
            setTimeout(() => {
                setPhase('done')
                setTimeout(() => {
                    onDraw(finalAmountRef.current, stopAt)
                }, 800)
            }, 400)
        }
    }

    return (
        <div className="page envelope-page">
            <FloatingParticles />
            <div className="envelope-content">
                <div className="greeting">
                    <h1 className="greeting-name">Thảo à,</h1>
                    <p className="subtitle">🎊 Chúc Mừng Năm Mới 2026 🎊</p>
                    <p className="greeting-sub">
                        {phase === 'idle' && 'Nhấn vào phong bì để bốc lì xì! 🎁'}
                        {phase === 'rolling' && 'Nhấn lần nữa để chốt số! 🎲'}
                        {phase === 'stopping' && '✨ Đang chốt...'}
                        {phase === 'done' && '🎉 Mở phong bì!'}
                    </p>
                </div>

                {/* Slot machine số tiền */}
                <div className={`slot-display ${phase === 'rolling' ? 'rolling' : ''} ${phase === 'stopping' ? 'stopping' : ''}`}>
                    {phase === 'idle' ? (
                        <span className="slot-placeholder">???</span>
                    ) : (
                        <span className="slot-amount">
                            {displayAmount ? formatMoney(displayAmount) : '???'}
                        </span>
                    )}
                </div>

                {/* Phong bì */}
                <div className="envelope-area">
                    <button
                        className={`envelope-btn phase-${phase}`}
                        onClick={handleClick}
                        disabled={phase === 'stopping' || phase === 'done'}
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
                            {(phase === 'stopping' || phase === 'done') && (
                                <div className="money-burst">
                                    <span>💰</span>
                                    <span>✨</span>
                                    <span>🎊</span>
                                </div>
                            )}
                        </div>
                    </button>

                    {phase === 'idle' && <p className="tap-hint">👆 Nhấn để quay số</p>}
                    {phase === 'rolling' && <p className="tap-hint anim-pulse">👆 Nhấn để chốt!</p>}
                </div>
            </div>
        </div>
    )
}
