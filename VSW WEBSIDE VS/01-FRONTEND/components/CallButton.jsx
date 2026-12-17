import { Phone } from 'lucide-react'
import '../styles/call-button.css'

const PRIMARY_PHONE = '+91 89767 50100'
const SECONDARY_PHONE = '+91 91365 14351'

export default function CallButton({ phone = PRIMARY_PHONE, secondPhone = SECONDARY_PHONE }) {
  const numbers = [phone, secondPhone]
    .map((value) => String(value || '').trim())
    .map((label, index) => ({ label, tel: label.replace(/[^\d+]/g, ''), primary: index === 0 }))
    .filter((item) => item.tel)
  if (!numbers.length) return null
  return (
    <div className="call-fabs">
      {numbers.map(({ label, tel, primary }) => (
        <a
          key={tel}
          className={`call-fab ${primary ? 'call-fab--primary' : 'call-fab--secondary'}`}
          href={`tel:${tel}`}
          aria-label={`Call VSW Solutions on ${label}`}
        >
          <span className="call-fab__icon" aria-hidden="true"><Phone size={20} strokeWidth={2} /></span>
          <span className="call-fab__text">
            <small>{primary ? 'Call us now' : 'Alternate number'}</small>
            <strong>{label}</strong>
          </span>
        </a>
      ))}
    </div>
  )
}
