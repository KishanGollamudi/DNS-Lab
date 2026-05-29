import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Mail, Linkedin, Github, FileText, Send, CheckCircle } from 'lucide-react'
import ResumeModal from './ResumeModal'

const GOLD       = '#c8960c'
const GOLD_LIGHT = '#e8b830'
const GOLD_DARK  = '#a0720a'

const EMAIL = 'gnmskishan@gmail.com'

export default function Contact() {
  const ref = useRef(null)
  const formRef = useRef<HTMLFormElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [resumeOpen, setResumeOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [toast, setToast] = useState<{ show: boolean; message: string; type: 'success' | 'error' }>({
    show: false,
    message: '',
    type: 'success',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const name = formData.name.trim()
    const email = formData.email.trim()
    const message = formData.message.trim()

    if (!name || !email || !message) {
      showToast('Please fill all fields', 'error')
      return
    }

    const subject = encodeURIComponent(`Portfolio contact from ${name}`)
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)

    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
    showToast('Opening your email app...', 'success')
    setFormData({ name: '', email: '', message: '' })
    formRef.current?.reset()
  }

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ show: true, message, type })
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 4000)
  }

  const copyEmail = () => {
    void navigator.clipboard?.writeText(EMAIL)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center mb-3"
          style={{ color: '#1c1608', fontFamily: "'Georgia', serif" }}
        >
          Let's talk
        </motion.h2>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="h-px w-16 rounded-full mx-auto mb-4"
          style={{ background: `linear-gradient(90deg, ${GOLD_DARK}, ${GOLD_LIGHT}, ${GOLD_DARK})` }}
        />
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center text-sm mb-12"
          style={{ color: '#7a6030' }}
        >
          Have a project in mind? Drop me a message below or connect via social links.
        </motion.p>

        {/* Contact Form */}
        <motion.form
          ref={formRef}
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="glass-card rounded-2xl p-6 md:p-8 mb-10 max-w-2xl mx-auto"
        >
          <div className="space-y-5">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: GOLD_DARK }}>
                Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 transition-all"
                style={{
                  background: 'rgba(255,252,242,0.5)',
                  border: '1px solid rgba(200,150,12,0.2)',
                  color: '#1c1608',
                }}
                placeholder="Your name"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: GOLD_DARK }}>
                Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 transition-all"
                style={{
                  background: 'rgba(255,252,242,0.5)',
                  border: '1px solid rgba(200,150,12,0.2)',
                  color: '#1c1608',
                }}
                placeholder="your.email@example.com"
                required
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: GOLD_DARK }}>
                Message
              </label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={5}
                className="w-full px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 transition-all resize-none"
                style={{
                  background: 'rgba(255,252,242,0.5)',
                  border: '1px solid rgba(200,150,12,0.2)',
                  color: '#1c1608',
                }}
                placeholder="Tell me about your project..."
                required
              />
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3.5 rounded-xl font-semibold text-white text-sm flex items-center justify-center gap-2 transition-all"
              style={{
                background: `linear-gradient(135deg, ${GOLD_DARK}, ${GOLD}, ${GOLD_LIGHT})`,
              }}
            >
              <Send className="w-4 h-4" />
              Compose Email
            </motion.button>
          </div>
        </motion.form>

        {/* Social Links */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center text-sm mb-6"
          style={{ color: '#7a6030' }}
        >
          Or connect with me on
        </motion.p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
          {/* Gmail — copy on click */}
          <motion.button
            onClick={copyEmail}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.5 }}
            whileHover={{ y: -6, boxShadow: '0 12px 32px rgba(184,134,11,0.18)', background: 'rgba(255,248,220,0.9)' }}
            whileTap={{ scale: 0.97 }}
            className="glass-card rounded-2xl p-5 flex flex-col items-center gap-2.5 transition-all relative"
          >
            <div className="p-2.5 rounded-xl" style={{ background: 'rgba(200,150,12,0.1)' }}>
              {copied ? <CheckCircle className="w-5 h-5" style={{ color: GOLD }} /> : <Mail className="w-5 h-5" style={{ color: GOLD }} />}
            </div>
            <span className="font-semibold text-xs" style={{ color: GOLD_DARK }}>
              {copied ? 'Copied!' : 'Gmail'}
            </span>
            <AnimatePresence>
              {copied && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: -36 }}
                  exit={{ opacity: 0, y: -44 }}
                  className="absolute top-0 left-1/2 -translate-x-1/2 text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap"
                  style={{ background: GOLD, color: 'white' }}
                >
                  Copied!
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>

          {/* LinkedIn */}
          <motion.a
            href="https://www.linkedin.com/in/gollamudi-kishan2498/"
            target="_blank" rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.68, duration: 0.5 }}
            whileHover={{ y: -6, boxShadow: '0 12px 32px rgba(184,134,11,0.18)', background: 'rgba(255,248,220,0.9)' }}
            whileTap={{ scale: 0.97 }}
            className="glass-card rounded-2xl p-5 flex flex-col items-center gap-2.5 transition-all"
          >
            <div className="p-2.5 rounded-xl" style={{ background: 'rgba(200,150,12,0.1)' }}>
              <Linkedin className="w-5 h-5" style={{ color: GOLD }} />
            </div>
            <span className="font-semibold text-xs" style={{ color: GOLD_DARK }}>LinkedIn</span>
          </motion.a>

          {/* GitHub */}
          <motion.a
            href="https://github.com/kishangollamudi"
            target="_blank" rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.76, duration: 0.5 }}
            whileHover={{ y: -6, boxShadow: '0 12px 32px rgba(184,134,11,0.18)', background: 'rgba(255,248,220,0.9)' }}
            whileTap={{ scale: 0.97 }}
            className="glass-card rounded-2xl p-5 flex flex-col items-center gap-2.5 transition-all"
          >
            <div className="p-2.5 rounded-xl" style={{ background: 'rgba(200,150,12,0.1)' }}>
              <Github className="w-5 h-5" style={{ color: GOLD }} />
            </div>
            <span className="font-semibold text-xs" style={{ color: GOLD_DARK }}>GitHub</span>
          </motion.a>

          {/* Resume — opens modal */}
          <motion.button
            onClick={() => setResumeOpen(true)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.84, duration: 0.5 }}
            whileHover={{ y: -6, boxShadow: '0 12px 32px rgba(184,134,11,0.18)', background: 'rgba(255,248,220,0.9)' }}
            whileTap={{ scale: 0.97 }}
            className="glass-card rounded-2xl p-5 flex flex-col items-center gap-2.5 transition-all"
          >
            <div className="p-2.5 rounded-xl" style={{ background: 'rgba(200,150,12,0.1)' }}>
              <FileText className="w-5 h-5" style={{ color: GOLD }} />
            </div>
            <span className="font-semibold text-xs" style={{ color: GOLD_DARK }}>Resume</span>
          </motion.button>
        </div>

        {/* Resume Modal */}
        {resumeOpen && <ResumeModal onClose={() => setResumeOpen(false)} />}
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast.show && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="fixed bottom-8 right-8 z-50 glass-card rounded-xl p-4 flex items-center gap-3 shadow-2xl max-w-sm"
            style={{
              border: toast.type === 'success' ? '1px solid rgba(200,150,12,0.3)' : '1px solid rgba(239,68,68,0.3)',
            }}
          >
            {toast.type === 'success' ? (
              <CheckCircle className="w-5 h-5 shrink-0" style={{ color: GOLD }} />
            ) : (
              <div className="w-5 h-5 shrink-0 rounded-full bg-red-500 flex items-center justify-center text-white text-xs font-bold">
                !
              </div>
            )}
            <p className="text-sm font-medium" style={{ color: '#1c1608' }}>
              {toast.message}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
