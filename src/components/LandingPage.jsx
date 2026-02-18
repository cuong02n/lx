import { useState } from 'react'
import FloatingParticles from './FloatingParticles'

export default function LandingPage({ onStart }) {
    const [name, setName] = useState('')
    const [error, setError] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        const trimmed = name.trim()
        if (!trimmed) {
            setError('Vui lòng nhập tên của bạn!')
            return
        }
        if (trimmed.length < 2) {
            setError('Tên phải có ít nhất 2 ký tự!')
            return
        }
        onStart(trimmed)
    }

    return (
        <div className="page landing-page">
            <FloatingParticles />
            <div className="landing-content">
                <div className="logo-area">
                    <div className="main-envelope">🧧</div>
                    <div className="sparkles">
                        <span className="sparkle s1">✨</span>
                        <span className="sparkle s2">⭐</span>
                        <span className="sparkle s3">✨</span>
                        <span className="sparkle s4">🌟</span>
                        <span className="sparkle s5">✨</span>
                    </div>
                </div>

                <div className="title-area">
                    <h1 className="main-title">Lì Xì Online</h1>
                    <p className="subtitle">🎊 Chúc Mừng Năm Mới 2026 🎊</p>
                    <p className="desc">Bốc một phong bì lì xì may mắn để nhận lộc đầu năm!</p>
                </div>

                <form className="name-form" onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label htmlFor="name-input" className="input-label">Tên của bạn</label>
                        <input
                            id="name-input"
                            type="text"
                            className={`name-input ${error ? 'input-error' : ''}`}
                            placeholder="Nhập tên của bạn..."
                            value={name}
                            onChange={(e) => {
                                setName(e.target.value)
                                setError('')
                            }}
                            maxLength={50}
                            autoComplete="off"
                        />
                        {error && <span className="error-msg">{error}</span>}
                    </div>
                    <button type="submit" className="btn-start" id="btn-start">
                        <span>Bốc Lì Xì Ngay</span>
                        <span className="btn-icon">🧧</span>
                    </button>
                </form>

                <div className="rules-note">
                    <span>⚠️</span>
                    <span>Mỗi người chỉ được bốc <strong>một lần</strong> duy nhất!</span>
                </div>
            </div>
        </div>
    )
}
