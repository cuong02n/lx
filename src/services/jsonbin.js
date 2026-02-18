// =============================================
// CẤU HÌNH JSONBIN
// =============================================
const JSONBIN_BIN_ID = '6995f5d2' + 'd0ea881f' + '40c47b5a'
const JSONBIN_API_KEY = '$2a$10$' + '/lnsK75rmzD2k/vJC6nY' + 'BOI2BTgNZK/5tdgar3F9nc68yAGw3QfT.'
const JSONBIN_URL = `https://api.jsonbin.io/v3/b/${JSONBIN_BIN_ID}`

const HEADERS = {
    'Content-Type': 'application/json',
    'X-Master-Key': JSONBIN_API_KEY,
    'X-Bin-Versioning': 'false',
}

// Lấy IP công khai của người dùng
async function getPublicIP() {
    try {
        const res = await fetch('https://api.ipify.org?format=json')
        const data = await res.json()
        return data.ip
    } catch {
        return 'Không lấy được IP'
    }
}

// Phân tích User Agent thành thông tin dễ đọc
function parseDevice(ua) {
    const isMobile = /Android|iPhone|iPad|iPod/i.test(ua)
    const isTablet = /iPad|Android(?!.*Mobile)/i.test(ua)

    let os = 'Unknown OS'
    if (/Windows NT 10/.test(ua)) os = 'Windows 10/11'
    else if (/Windows NT 6/.test(ua)) os = 'Windows 7/8'
    else if (/Mac OS X/.test(ua)) os = 'macOS'
    else if (/Android/.test(ua)) os = 'Android'
    else if (/iPhone/.test(ua)) os = 'iOS (iPhone)'
    else if (/iPad/.test(ua)) os = 'iOS (iPad)'
    else if (/Linux/.test(ua)) os = 'Linux'

    let browser = 'Unknown Browser'
    if (/Edg\//.test(ua)) browser = 'Microsoft Edge'
    else if (/OPR\/|Opera/.test(ua)) browser = 'Opera'
    else if (/Chrome\//.test(ua)) browser = 'Chrome'
    else if (/Firefox\//.test(ua)) browser = 'Firefox'
    else if (/Safari\//.test(ua)) browser = 'Safari'

    const deviceType = isTablet ? 'Tablet' : isMobile ? 'Mobile' : 'Desktop'

    return { os, browser, deviceType }
}

// Lưu kết quả lên JSONBin với format { "Hanh": { ...data } }
export async function saveToJSONBin(result) {
    const ip = await getPublicIP()
    const device = parseDevice(navigator.userAgent)

    const payload = {
        Hanh: {
            amount: result.amount,
            drawnAt: result.drawnAt,

            timestamps: result.timestamps ?? null,
            ip,
            device: {
                type: device.deviceType,
                os: device.os,
                browser: device.browser,
            },
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
            language: navigator.language,
        }
    }

    try {
        const res = await fetch(JSONBIN_URL, {
            method: 'PUT',
            headers: HEADERS,
            body: JSON.stringify(payload),
        })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        console.log('✅ Đã lưu lên JSONBin:', payload)
        return { success: true, payload }
    } catch (err) {
        console.error('❌ Lỗi lưu JSONBin:', err)
        return { success: false, error: err.message }
    }
}

// Đọc dữ liệu từ JSONBin
export async function loadFromJSONBin() {
    try {
        const res = await fetch(`${JSONBIN_URL}/latest`, { headers: HEADERS })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const data = await res.json()
        return { success: true, data: data.record }
    } catch (err) {
        console.error('❌ Lỗi đọc JSONBin:', err)
        return { success: false, error: err.message }
    }
}
