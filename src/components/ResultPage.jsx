import { useEffect, useRef } from 'react'
import FloatingParticles from './FloatingParticles'
import Banknote from './Banknote'

function formatMoney(amount) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND',
    }).format(amount)
}

function formatDate(isoString) {
    const d = new Date(isoString)
    return d.toLocaleString('vi-VN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    })
}

function getAmountTier(amount) {
    if (amount >= 1000000) return 'jackpot'
    if (amount >= 300000) return 'big'
    if (amount >= 100000) return 'medium'
    return 'small'
}

export default function ResultPage({ result, alreadyDrawn, onReset }) {
    const tier = getAmountTier(result.amount)
    const hasLaunched = useRef(false)

    useEffect(() => {
        if (hasLaunched.current) return
        hasLaunched.current = true

        import('canvas-confetti').then(({ default: confetti }) => {
            const duration = tier === 'jackpot' ? 5000 : 3000
            const end = Date.now() + duration

            const colors =
                tier === 'jackpot'
                    ? ['#FFD700', '#FF4500', '#FF6347', '#FFD700', '#FFA500']
                    : ['#FF0000', '#FFD700', '#FF6B6B', '#FFF0A0']

            const frame = () => {
                confetti({
                    particleCount: tier === 'jackpot' ? 6 : 3,
                    angle: 60,
                    spread: 55,
                    origin: { x: 0 },
                    colors,
                })
                confetti({
                    particleCount: tier === 'jackpot' ? 6 : 3,
                    angle: 120,
                    spread: 55,
                    origin: { x: 1 },
                    colors,
                })
                if (Date.now() < end) requestAnimationFrame(frame)
            }
            frame()
        })
    }, [tier])

    return (
        <div className={`page result-page tier-${tier}`}>
            <FloatingParticles />

            <div className="result-content">
                {alreadyDrawn && (
                    <div className="already-drawn-badge">
                        🔒 Em đã bốc lì xì trước đó
                    </div>
                )}

                <div className="result-header">
                    <div className="result-envelope-icon">🧧</div>
                    <h2 className="result-name">
                        <span className="name-highlight">Hạnh !!</span> {tier === 'jackpot' ? '🎆' : '🎉'}
                    </h2>
                    <p className="result-congrats">
                        {tier === 'jackpot' ? 'JACKPOT! Đại may mắn năm nay rồi!' : 'Chúc mừng! Đây là lì xì của em năm nay!'}
                    </p>
                </div>

                <div className={`amount-card tier-card-${tier}`}>
                    <div className="amount-value" id="amount-display">
                        {formatMoney(result.amount)}
                    </div>
                    {tier === 'jackpot' && (
                        <div className="jackpot-badge">🏆 JACKPOT 🏆</div>
                    )}
                </div>

                <div className="result-message">
                    <p>{result.message}</p>
                </div>




            </div>
        </div>
    )
}
