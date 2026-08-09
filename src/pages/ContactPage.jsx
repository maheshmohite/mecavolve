import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, Send, Paperclip, X } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import AnimatedSection from '../components/ui/AnimatedSection'
import SEO from '../components/ui/SEO'
import { companyInfo } from '../data/siteData'
import { services } from '../data/services'

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', company: '', service: '', message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [files, setFiles] = useState([])
  const [fileError, setFileError] = useState('')

  const MAX_FILE_SIZE = 20 * 1024 * 1024
  const ALLOWED_EXTS = ['pdf', 'dwg', 'dxf', 'stp', 'step', 'igs', 'png', 'jpg', 'jpeg', 'zip']

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files)
    const invalid = selected.filter((f) => {
      const ext = f.name.split('.').pop().toLowerCase()
      return !ALLOWED_EXTS.includes(ext) || f.size > MAX_FILE_SIZE
    })
    if (invalid.length) {
      setFileError(`Some files were skipped. Allowed: ${ALLOWED_EXTS.join(', ')} · Max 20 MB each.`)
    } else {
      setFileError('')
    }
    const valid = selected.filter((f) => {
      const ext = f.name.split('.').pop().toLowerCase()
      return ALLOWED_EXTS.includes(ext) && f.size <= MAX_FILE_SIZE
    })
    setFiles((prev) => [...prev, ...valid].slice(0, 5))
    e.target.value = ''
  }

  const removeFile = (index) => setFiles((prev) => prev.filter((_, i) => i !== index))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    setError('')
    try {
      const fd = new FormData()
      Object.entries(form).forEach(([k, v]) => fd.append(k, v))
      files.forEach((f) => fd.append('files[]', f))
      const res = await fetch('/mail.php', { method: 'POST', body: fd })
      const json = await res.json()
      if (!res.ok || !json.success) throw new Error(json.message)
      setSubmitted(true)
    } catch {
      setError('Something went wrong. Please try again or email us directly.')
    } finally {
      setSending(false)
    }
  }

  const inputCls =
    'w-full bg-bg border border-border rounded px-4 py-3 text-[0.88rem] text-white ' +
    'placeholder-muted/40 focus:outline-none focus:border-accent transition-colors'

  const labelCls = 'block text-[0.78rem] font-semibold text-white/80 mb-1.5'

  return (
    <>
      <SEO
        title="Contact Mecavolve | Start a Mechanical Design Project"
        description="Contact Mecavolve Engineering to discuss your mechanical design, 3D CAD, or product development project. US & UK clients. Reply within 24 hours."
        canonical="/contact"
      />
      <PageHero
        eyebrow="Contact"
        title="Start a project."
        subtitle="Share your engineering challenge and we'll recommend the right service, scope, and next steps. We respond within 24 business hours."
      />

      <section className="py-16 md:py-20 bg-bg">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 md:gap-14">

            {/* Form */}
            <AnimatedSection className="lg:col-span-3">
              <h2 className="text-[1.4rem] font-bold text-white mb-2">Send us a message</h2>
              <p className="text-muted text-[0.88rem] mb-8">
                Fill in the form below and a member of our team will respond within 24 hours.
              </p>

              {submitted ? (
                <div className="card p-10 text-center">
                  <div className="text-3xl mb-3">✅</div>
                  <h3 className="text-[1.05rem] font-bold text-white mb-2">Message sent.</h3>
                  <p className="text-muted text-[0.88rem]">
                    Thank you for reaching out. A Mecavolve engineer will contact you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {[
                      { label: 'Full Name *',    name: 'name',    type: 'text',  placeholder: 'John Smith' },
                      { label: 'Email Address *', name: 'email',  type: 'email', placeholder: 'john@company.com' },
                      { label: 'Phone Number',    name: 'phone',  type: 'tel',   placeholder: '+1 555 000 0000' },
                      { label: 'Company Name',    name: 'company', type: 'text', placeholder: 'Smith Engineering Ltd' },
                    ].map(({ label, name, type, placeholder }) => (
                      <div key={name}>
                        <label className={labelCls}>{label}</label>
                        <input
                          type={type} name={name} value={form[name]}
                          onChange={handleChange} placeholder={placeholder}
                          required={name === 'name' || name === 'email'}
                          className={inputCls}
                        />
                      </div>
                    ))}
                  </div>

                  <div>
                    <label className={labelCls}>Service Required</label>
                    <select
                      name="service" value={form.service} onChange={handleChange}
                      className={inputCls + ' bg-bg'}
                    >
                      <option value="">Select a service…</option>
                      {services.map((s) => (
                        <option key={s.slug} value={s.slug}>{s.title}</option>
                      ))}
                      <option value="other">Other / Not Listed</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelCls}>Project Details *</label>
                    <textarea
                      name="message" value={form.message} onChange={handleChange}
                      required rows={5}
                      placeholder="Describe your project — deliverables needed, timeline, software requirements, standards, etc."
                      className={inputCls + ' resize-none'}
                    />
                  </div>

                  {/* File Upload */}
                  <div>
                    <label className={labelCls}>
                      Attach Files{' '}
                      <span className="text-muted font-normal">
                        (optional — PDF, DWG, DXF, STP, PNG, ZIP · max 20 MB · up to 5 files)
                      </span>
                    </label>
                    <label htmlFor="file-upload"
                      className="flex items-center gap-3 w-full border border-dashed border-border
                                 rounded px-4 py-4 cursor-pointer hover:border-accent transition-colors"
                    >
                      <Paperclip size={16} className="text-muted flex-shrink-0" strokeWidth={1.8} />
                      <span className="text-[0.85rem] text-muted">Click to attach files</span>
                      <input id="file-upload" type="file" multiple
                        accept=".pdf,.dwg,.dxf,.stp,.step,.igs,.png,.jpg,.jpeg,.zip"
                        className="hidden" onChange={handleFileChange} />
                    </label>
                    {files.length > 0 && (
                      <ul className="mt-2 space-y-1.5">
                        {files.map((f, i) => (
                          <li key={i}
                            className="flex items-center justify-between bg-bg-surface
                                       border border-border rounded px-3 py-2 text-[0.82rem]">
                            <span className="text-white/80 truncate">{f.name}</span>
                            <button type="button" onClick={() => removeFile(i)}
                              className="ml-3 text-muted hover:text-red-400 transition-colors flex-shrink-0"
                              aria-label="Remove file">
                              <X size={13} />
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                    {fileError && (
                      <p className="text-amber-400 text-[0.82rem] mt-1.5">{fileError}</p>
                    )}
                  </div>

                  {error && <p className="text-red-400 text-[0.85rem]">{error}</p>}

                  <button type="submit" disabled={sending}
                    className="btn btn-accent px-8 py-3 text-[0.9rem] disabled:opacity-60 disabled:cursor-not-allowed">
                    <Send size={15} strokeWidth={2} />
                    {sending ? 'Sending…' : 'Send message'}
                  </button>
                </form>
              )}
            </AnimatedSection>

            {/* Contact info */}
            <AnimatedSection delay={0.1} className="lg:col-span-2 space-y-5">
              <div className="card p-7">
                <h3 className="text-[1rem] font-bold text-white mb-6">Contact information</h3>
                <div className="space-y-5">
                  {[
                    { Icon: Phone, label: 'Phone', content: companyInfo.phone, href: `tel:${companyInfo.phone}` },
                    { Icon: Mail,  label: 'Email', content: companyInfo.email, href: `mailto:${companyInfo.email}` },
                    { Icon: Clock, label: 'Response time', content: 'Within 24 business hours', href: null },
                  ].map(({ Icon, label, content, href }) => (
                    <div key={label} className="flex gap-3.5 items-start">
                      <Icon size={15} className="text-accent flex-shrink-0 mt-0.5" strokeWidth={1.7} />
                      <div>
                        <div className="text-[0.7rem] uppercase tracking-wider text-muted/60 mb-0.5">{label}</div>
                        {href ? (
                          <a href={href} className="text-[0.87rem] text-white/80 hover:text-accent transition-colors break-all">
                            {content}
                          </a>
                        ) : (
                          <p className="text-[0.87rem] text-white/80">{content}</p>
                        )}
                      </div>
                    </div>
                  ))}

                  <div className="flex gap-3.5 items-start">
                    <MapPin size={15} className="text-accent flex-shrink-0 mt-0.5" strokeWidth={1.7} />
                    <div>
                      <div className="text-[0.7rem] uppercase tracking-wider text-muted/60 mb-0.5">Address</div>
                      <a
                        href="https://www.google.com/maps/search/?api=1&query=Ganga+Trueno+Business+Park+Viman+Nagar+Pune"
                        target="_blank" rel="noopener noreferrer"
                        className="text-[0.85rem] text-white/70 leading-relaxed hover:text-accent transition-colors"
                      >
                        {companyInfo.address}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Markets */}
              <div className="card p-7">
                <h4 className="text-[0.78rem] font-bold text-white mb-4">Markets served</h4>
                <div className="space-y-3">
                  {[
                    { flag: '🇺🇸', name: 'United States' },
                    { flag: '🇬🇧', name: 'United Kingdom' },
                  ].map(({ flag, name }) => (
                    <div key={name} className="flex items-center gap-3">
                      <span className="text-xl">{flag}</span>
                      <span className="text-[0.87rem] text-muted">{name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

          </div>
        </div>
      </section>
    </>
  )
}
