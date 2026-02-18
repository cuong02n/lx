// Màu sắc và tên của từng tờ tiền Việt Nam
const NOTE_STYLES = {
    500000: { bg: '#4A90D9', accent: '#2C6FAC', label: '500.000đ', short: '500K' },
    200000: { bg: '#E8A020', accent: '#B87A10', label: '200.000đ', short: '200K' },
    100000: { bg: '#6BBF6B', accent: '#4A9A4A', label: '100.000đ', short: '100K' },
    50000: { bg: '#E05050', accent: '#B83030', label: '50.000đ', short: '50K' },
    20000: { bg: '#5BB8D4', accent: '#3A90AA', label: '20.000đ', short: '20K' },
    10000: { bg: '#C47EC4', accent: '#9A5A9A', label: '10.000đ', short: '10K' },
}

export default function Banknote({ denomination, index }) {
    const style = NOTE_STYLES[denomination] || { bg: '#888', accent: '#555', label: `${denomination}đ`, short: `${denomination / 1000}K` }

    return (
        <div
            className="banknote"
            style={{
                '--note-bg': style.bg,
                '--note-accent': style.accent,
                animationDelay: `${index * 0.15}s`,
            }}
        >
            <div className="banknote-inner">
                {/* Góc trái */}
                <div className="note-corner note-corner-tl">{style.short}</div>
                {/* Góc phải */}
                <div className="note-corner note-corner-br">{style.short}</div>
                {/* Trung tâm */}
                <div className="note-center">
                    <div className="note-emblem">₫</div>
                    <div className="note-amount">{style.label}</div>
                    <div className="note-country">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</div>
                </div>
                {/* Hoa văn */}
                <div className="note-pattern-left" />
                <div className="note-pattern-right" />
            </div>
        </div>
    )
}
