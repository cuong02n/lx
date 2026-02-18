import { useState, useEffect } from 'react'
import EnvelopePage from './components/EnvelopePage'
import ResultPage from './components/ResultPage'
import { saveToJSONBin, loadFromJSONBin } from './services/jsonbin'

// Danh sách phong bì lì xì với số tiền ngẫu nhiên
const ENVELOPES = [
    { amount: 50000, message: 'Chúc mừng năm mới! Vạn sự như ý! 🎊' },
    { amount: 100000, message: 'Năm mới phát tài phát lộc! 💰' },
    { amount: 200000, message: 'Chúc bạn năm mới an khang thịnh vượng! 🌟' },
    { amount: 500000, message: 'Đại cát đại lợi! Tiền vào như nước! 🎉' },
    { amount: 20000, message: 'Chúc mừng năm mới! Sức khỏe dồi dào! 🌺' },
    { amount: 150000, message: 'Năm mới vui vẻ, hạnh phúc tràn đầy! 🏮' },
    { amount: 300000, message: 'Phúc lộc thọ! Năm mới bình an! ✨' },
    { amount: 1000000, message: 'JACKPOT! Năm nay đại phát! Cực kỳ may mắn! 🎆' },
    { amount: 88000, message: 'Số 8 - Phát tài! Chúc mừng năm mới! 🧧' },
    { amount: 168000, message: 'Nhất lộc nhị phúc! Năm mới thịnh vượng! 🌸' },
]

function getRandomEnvelope() {
    const weights = [15, 20, 15, 8, 15, 12, 10, 1, 12, 12]
    const totalWeight = weights.reduce((a, b) => a + b, 0)
    let random = Math.random() * totalWeight
    for (let i = 0; i < weights.length; i++) {
        random -= weights[i]
        if (random <= 0) return ENVELOPES[i]
    }
    return ENVELOPES[0]
}

const DENOMINATIONS = [500000, 200000, 100000, 50000, 20000, 10000]

function getBanknotes(amount) {
    const notes = []
    let remaining = amount
    for (const denom of DENOMINATIONS) {
        while (remaining >= denom) {
            notes.push(denom)
            remaining -= denom
        }
    }
    return notes
}

export default function App() {
    const [page, setPage] = useState('loading') // 'loading' | 'envelope' | 'result'
    const [result, setResult] = useState(null)

    // Khi mở app: đọc từ JSONBin để kiểm tra đã bốc chưa
    useEffect(() => {
        loadFromJSONBin().then(({ success, data }) => {
            if (success && data?.Hanh?.amount) {
                // Đã bốc rồi → hiển thị kết quả
                const hanh = data.Hanh
                setResult({
                    amount: hanh.amount,
                    message: hanh.message || '',
                    drawnAt: hanh.drawnAt,
                    banknotes: getBanknotes(hanh.amount),
                })
                setPage('result')
            } else {
                // Chưa bốc → vào trang bốc
                setPage('envelope')
            }
        })
    }, [])

    const handleDraw = () => {
        const envelope = getRandomEnvelope()
        const banknotes = getBanknotes(envelope.amount)
        const data = {
            amount: envelope.amount,
            message: envelope.message,
            banknotes,
            drawnAt: new Date().toISOString(),
        }
        setResult(data)
        setPage('result')
        // Lưu lên JSONBin
        saveToJSONBin(data)
    }

    if (page === 'loading') {
        return (
            <div className="app loading-screen">
                <div className="loading-content">
                    <div className="loading-icon">🧧</div>
                    <p className="loading-text">Đang tải...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="app">
            {page === 'envelope' && (
                <EnvelopePage onDraw={handleDraw} />
            )}
            {page === 'result' && result && (
                <ResultPage
                    result={result}
                    alreadyDrawn={false}
                    onReset={null}
                />
            )}
        </div>
    )
}
