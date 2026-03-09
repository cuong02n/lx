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
            const colors = tier === 'jackpot'
                ? ['#FFD700', '#FF4500', '#FF6347', '#FFA500', '#fff']
                : ['#FF0000', '#FFD700', '#FF6B6B', '#FFF0A0', '#fff']

            // Pháo hoa: bắn từ trung tâm lên
            const firework = (x, y) => confetti({
                particleCount: tier === 'jackpot' ? 120 : 80,
                startVelocity: 45,
                spread: 360,
                ticks: 80,
                origin: { x, y },
                colors,
                shapes: ['circle', 'square'],
                scalar: 1.1,
            })

            // Bắn ngay lập tức từ giữa
            firework(0.5, 0.5)

            // Bắn thêm từ 2 bên sau 300ms
            setTimeout(() => {
                firework(0.2, 0.6)
                firework(0.8, 0.6)
            }, 300)

            if (tier === 'jackpot') {
                // Jackpot: thêm nhiều đợt
                setTimeout(() => firework(0.5, 0.3), 600)
                setTimeout(() => {
                    firework(0.1, 0.5)
                    firework(0.9, 0.5)
                }, 900)
                setTimeout(() => firework(0.5, 0.6), 1200)
            }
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
                        <span className="name-highlight">Thảo !!</span> {tier === 'jackpot' ? '🎆' : '🎉'}
                    </h2>
                    <p className="result-congrats">
                        {tier === 'jackpot' ? 'JACKPOT! Năm nay đại phát! 🎆' : 'Anh gửi chút lộc đầu năm 🧧'}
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
                    <p>{tier === 'jackpot'
                        ? 'JACKPOT! Năm nay đại phát! Chúc em vạn sự như ý! 🎆'
                        : 'Chúc em năm mới an khang thịnh vượng, vạn sự như ý! 🌸'}
                    </p>
                </div>




            </div>
        </div>
    )
}
