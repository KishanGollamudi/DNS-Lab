import { motion, AnimatePresence } from 'framer-motion'
import { X, ExternalLink } from 'lucide-react'

const GOLD_DARK = '#a0720a'

// Convert Google Drive view URL to embed URL
const DRIVE_EMBED = 'https://drive.google.com/file/d/1fsHOekbsH1xRm1b8QkPX-xICiVtWWFW3/preview'
const DRIVE_URL   = 'https://drive.google.com/file/d/1fsHOekbsH1xRm1b8QkPX-xICiVtWWFW3/view?usp=sharing'

export default function ResumeModal({ onClose }: { onClose: () => void }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] flex items-center justify-center p-4"
        style={{ background: 'rgba(28,22,8,0.6)', backdropFilter: 'blur(8px)' }}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 28 }}
          className="glass-card rounded-2xl overflow-hidden w-full max-w-3xl"
          style={{ maxHeight: '90vh', border: '1px solid rgba(200,150,12,0.3)' }}
          onClick={e => e.stopPropagation()}
        >
          {/* Modal header */}
          <div
            className="flex items-center justify-between px-5 py-4"
            style={{ borderBottom: '1px solid rgba(200,150,12,0.15)', background: 'rgba(200,150,12,0.06)' }}
          >
            <p className="font-semibold text-sm" style={{ color: GOLD_DARK, fontFamily: "'Georgia', serif" }}>
              Resume — Kishan Gollamudi
            </p>
            <div className="flex items-center gap-2">
              <a
                href={DRIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full transition-all"
                style={{ color: GOLD_DARK, border: '1px solid rgba(200,150,12,0.3)', background: 'rgba(200,150,12,0.08)' }}
              >
                <ExternalLink className="w-3 h-3" />
                Open in Drive
              </a>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full transition-all"
                style={{ color: GOLD_DARK, background: 'rgba(200,150,12,0.08)' }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* PDF embed */}
          <iframe
            src={DRIVE_EMBED}
            className="w-full"
            style={{ height: '75vh', border: 'none' }}
            title="Resume Preview"
            allow="autoplay"
          />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
