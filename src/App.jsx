import { useState, useEffect, useCallback, useRef } from 'react'
import EnvelopePage from './components/EnvelopePage'
import ResultPage from './components/ResultPage'
import { saveToJSONBin, loadFromJSONBin } from './services/jsonbin'

// Bell curve: càng xa 200k càng hiếm, max 400k
// 100k  150k  200k  250k  300k  350k  400k
const ENVELOPES = [
    { amount: 100000 },
    { amount: 150000 },
    { amount: 200000 },
    { amount: 250000 },
    { amount: 300000 },
    { amount: 350000 },
    { amount: 400000 },
]

const STORAGE_KEY = 'lixi_2026_drawn'

function getRandomEnvelope() {
    //         100  150  200  250  300  350  400
    const weights = [8, 16, 45, 15, 8, 5, 3]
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

function parseHanhData(data) {
    const hanh = data.Hanh
    return {
        amount: hanh.amount,
        drawnAt: hanh.drawnAt,
        banknotes: getBanknotes(hanh.amount),
    }
}

export default function App() {
    const [page, setPage] = useState('loading') // 'loading' | 'envelope' | 'result'
    const [result, setResult] = useState(null)
    const [toast, setToast] = useState(null)
    const envelopeLoadTimeRef = useRef(null) // thời điểm Hạnh vào trang bốc
    const firstRollAtRef = useRef(null)       // thời điểm bấm quay lần 1
    const stopAtRef = useRef(null)            // thời điểm bấm dừng

    const showToast = (msg) => {
        setToast(msg)
        setTimeout(() => setToast(null), 4000)
    }

    // Check JSONBin và cập nhật state
    const checkServer = useCallback(async (isInitial = false) => {
        const { success, data } = await loadFromJSONBin()
        if (success && data?.Hanh?.amount) {
            if (isInitial) {
                setResult(parseHanhData(data))
                setPage('result')
            } else {
                const amount = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(data.Hanh.amount)
                showToast(`Hạnh à, em đã bốc rồi, lì xì của em là ${amount} nhé 🧧`)
                setTimeout(() => {
                    setResult(parseHanhData(data))
                    setPage('result')
                }, 3000)
            }
            return true // đã có data
        }
        return false
    }, [])

    // Load lần đầu khi mở app / reload
    useEffect(() => {
        checkServer(true).then((hasData) => {
            if (!hasData) {
                setPage('envelope')
                envelopeLoadTimeRef.current = new Date().toISOString() // bắt đầu đếm giờ
            }
        })
    }, [checkServer])

    // Poll mỗi 1 giây khi đang ở trang envelope
    useEffect(() => {
        if (page !== 'envelope') return
        const interval = setInterval(() => checkServer(false), 1000)
        return () => clearInterval(interval)
    }, [page, checkServer])

    // Check khi tab được focus lại (switch tab / push từ tab khác)
    useEffect(() => {
        if (page !== 'envelope') return
        const onVisible = () => {
            if (document.visibilityState === 'visible') checkServer(false)
        }
        document.addEventListener('visibilitychange', onVisible)
        return () => document.removeEventListener('visibilitychange', onVisible)
    }, [page, checkServer])

    const handleDraw = (amount, stopAt) => {
        const banknotes = getBanknotes(amount)
        const data = {
            amount,
            banknotes,
            drawnAt: new Date().toISOString(),
            timestamps: {
                firstVisitAt: envelopeLoadTimeRef.current,
                firstRollAt: firstRollAtRef.current,
                stopAt,
            },
        }
        setResult(data)
        setPage('result')
        saveToJSONBin(data)
    }

    // Tính kết quả trước khi rolling bắt đầu
    const handleStartRoll = () => {
        firstRollAtRef.current = new Date().toISOString()
        return getRandomEnvelope().amount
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
            {/* Toast cảnh báo */}
            {toast && (
                <div className="toast-warning">
                    {toast}
                </div>
            )}

            {page === 'envelope' && (
                <EnvelopePage onDraw={handleDraw} onStartRoll={handleStartRoll} />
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
