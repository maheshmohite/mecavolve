import { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send, Bot, User } from 'lucide-react'

// ── Knowledge base ────────────────────────────────────────────────────────────
const KB = {
  services: {
    mechanical: {
      label: 'Mechanical Design',
      text: 'We deliver full mechanical design engineering from concept through to detailed design — covering component geometry, material selection, load analysis, and design-for-manufacture. Deliverables include SolidWorks/CATIA models and design reports.',
    },
    cad: {
      label: '3D CAD & Machine Design',
      text: 'Our CAD team produces precision 3D models and complete machine design packages including motion studies, interference checks, and BOM-ready assemblies. We work in SolidWorks, CATIA, and Inventor.',
    },
    product: {
      label: 'Product Design',
      text: 'We support product development from industrial design concepts through engineering validation — covering form, function, DFM review, and handover-ready CAD models for manufacture.',
    },
    sheetmetal: {
      label: 'Sheet Metal & Structural',
      text: 'Specialist sheet metal part design (flat patterns, bend allowances, forming features) and structural steel framing design with weld detail and compliance to AISC / BS standards.',
    },
    reverse: {
      label: 'Reverse Engineering',
      text: 'We reverse-engineer legacy components using scan data, physical measurement, and engineering judgment — producing clean parametric CAD models suitable for re-manufacture or redesign.',
    },
    gdt: {
      label: 'GD&T Implementation',
      text: 'We apply ASME Y14.5 and ISO GPS geometric tolerancing to your drawings — ensuring tolerance schemes are functional, inspectable, and production-ready.',
    },
    prototyping: {
      label: 'Prototyping Support',
      text: 'We prepare prototype-ready CAD and drawings optimised for 3D printing, CNC machining, or sheet metal fabrication — bridging the gap between design intent and first article.',
    },
    drawings: {
      label: 'Manufacturing Drawings',
      text: 'Production-ready 2D drawing packages to ASME Y14.100 / ISO 128 standards — covering general arrangement, detail, and assembly drawings with full GD&T and revision control.',
    },
    assembly: {
      label: 'Assembly Documentation',
      text: 'We produce illustrated assembly instructions, exploded-view drawings, BOM tables, and work-instruction packages to support production, maintenance, and service teams.',
    },
    custom: {
      label: 'Custom Solutions',
      text: "Have a unique engineering challenge? We scope custom engagements across all mechanical disciplines. Tell us your requirement and we'll confirm capability and approach.",
    },
  },
  about:
    'Mecavolve Engineering is a precision mechanical design and CAD services firm founded in 2020. We serve engineering teams across the United States and United Kingdom, delivering 12+ core capabilities with a 100% production-focused approach.',
  contact:
    'You can reach us at:\n📧 services@mecavolve.com\n📞 +1 432 293 7220\n🌐 www.mecavolve.com\n📍 Ganga Trueno Business Park, Pune 411014\n\nWe typically respond within 1 business day.',
  industries:
    'We serve clients across:\n• Manufacturing & Industrial\n• Automotive\n• Aerospace & Defense\n• Energy & Power\n• Consumer Products\n• Industrial Equipment\n\nDon\'t see your sector? We work across many verticals — contact us to confirm fit.',
}

const SERVICE_OPTIONS = Object.values(KB.services).map((v) => v.label)

// ── Bot message helper ────────────────────────────────────────────────────────
function botMsg(text, quickReplies = []) {
  return { from: 'bot', text, quickReplies }
}

const MAIN_MENU = ['Our Services', 'Industries We Serve', 'About Mecavolve', 'Contact Info', 'Get a Quote']
const SERVICE_MENU = [...Object.values(KB.services).map((s) => s.label), '← Back']

// ── Lead persistence ──────────────────────────────────────────────────────────
function saveLead(lead) {
  const existing = JSON.parse(localStorage.getItem('mecavolve_leads') || '[]')
  existing.push({ ...lead, id: Date.now(), timestamp: new Date().toISOString(), status: 'new' })
  localStorage.setItem('mecavolve_leads', JSON.stringify(existing))
}

// ── Lead capture steps ────────────────────────────────────────────────────────
const LEAD_STEPS = ['name', 'email', 'phone', 'service', 'message']

function nextLeadPrompt(step) {
  switch (step) {
    case 'name':    return botMsg("What's your full name?")
    case 'email':   return botMsg("What's your email address?")
    case 'phone':   return botMsg('Your phone number? (optional)', ['Skip'])
    case 'service': return botMsg('Which service are you enquiring about?', SERVICE_OPTIONS)
    case 'message': return botMsg('Briefly describe your project or requirements.')
    default:        return null
  }
}

// ── Component ─────────────────────────────────────────────────────────────────
export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    botMsg(
      "👋 Hi! Welcome to Mecavolve Engineering. I'm MecaBot — here to help you explore our services and connect you with our team.",
      MAIN_MENU
    ),
  ])
  const [input, setInput] = useState('')
  const [leadMode, setLeadMode] = useState(false)
  const [leadStep, setLeadStep] = useState(0)
  const [leadData, setLeadData] = useState({})
  const [done, setDone] = useState(false)
  const bottomRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  function addMessages(...msgs) {
    setMessages((prev) => [...prev, ...msgs])
  }

  function handleUserInput(text) {
    if (!text.trim() || done) return
    const userBubble = { from: 'user', text }
    setInput('')
    if (leadMode) { handleLeadStep(text, userBubble); return }
    handleMenu(text, userBubble)
  }

  function handleMenu(text, userBubble) {
    const t = text.trim()

    if (t === 'Our Services') {
      addMessages(userBubble, botMsg('Here are our core services — select one for details:', SERVICE_MENU))
      return
    }
    if (t === 'Industries We Serve') {
      addMessages(userBubble, botMsg(KB.industries, [...MAIN_MENU]))
      return
    }
    if (t === 'About Mecavolve') {
      addMessages(userBubble, botMsg(KB.about, [...MAIN_MENU]))
      return
    }
    if (t === 'Contact Info') {
      addMessages(userBubble, botMsg(KB.contact, ['Get a Quote', '← Main Menu']))
      return
    }
    if (t === 'Get a Quote') {
      addMessages(userBubble, botMsg("I'll collect a few quick details and pass them to our engineering team."))
      setLeadMode(true)
      setLeadStep(0)
      setLeadData({})
      setTimeout(() => addMessages(nextLeadPrompt('name')), 300)
      return
    }

    // Service detail
    const serviceEntry = Object.values(KB.services).find((s) => s.label === t)
    if (serviceEntry) {
      addMessages(userBubble, botMsg(serviceEntry.text, ['Get a Quote', '← Services', '← Main Menu']))
      return
    }

    // Back navigation
    if (t === '← Back' || t === '← Services') {
      addMessages(userBubble, botMsg('Which service would you like to explore?', SERVICE_MENU))
      return
    }
    if (t === '← Main Menu') {
      addMessages(userBubble, botMsg('How can I help you?', MAIN_MENU))
      return
    }

    // Free-text fallback
    addMessages(
      userBubble,
      botMsg("I'm here to help with Mecavolve's services or connect you with our team. Choose an option below:", MAIN_MENU)
    )
  }

  function handleLeadStep(text, userBubble) {
    const stepKey = LEAD_STEPS[leadStep]
    const value = text === 'Skip' ? '' : text.trim()

    if (stepKey === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      addMessages(userBubble, botMsg("That doesn't look like a valid email address. Please try again."))
      return
    }

    const updatedLead = { ...leadData, [stepKey]: value }
    setLeadData(updatedLead)
    const nextStep = leadStep + 1

    if (nextStep >= LEAD_STEPS.length) {
      saveLead(updatedLead)
      setLeadMode(false)
      setDone(true)
      addMessages(
        userBubble,
        botMsg(
          `Thank you, ${updatedLead.name}! Your enquiry has been received. A Mecavolve engineer will contact you at ${updatedLead.email} within 1 business day.\n\nIs there anything else I can help with?`,
          ['← Main Menu']
        )
      )
      setDone(false)
    } else {
      setLeadStep(nextStep)
      addMessages(userBubble, nextLeadPrompt(LEAD_STEPS[nextStep]))
    }
  }

  function handleSend() { handleUserInput(input) }

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() }
  }

  return (
    <>
      {/* Trigger button */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close chat' : 'Chat with MecaBot'}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-accent text-bg shadow-float flex items-center justify-center hover:bg-accent/90 transition-colors"
      >
        {open ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-24 right-0 left-0 mx-3 sm:left-auto sm:right-6 sm:mx-0 sm:w-96 z-50 flex flex-col rounded-2xl overflow-hidden shadow-float border border-border bg-bg-surface">

          {/* Header */}
          <div className="bg-bg text-white px-4 py-3 flex items-center gap-3 border-b border-border">
            <div className="w-9 h-9 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
              <Bot size={18} className="text-bg" />
            </div>
            <div>
              <p className="font-semibold text-sm leading-tight text-white">MecaBot</p>
              <p className="text-xs text-accent/70 leading-tight">Mecavolve Engineering · Always Online</p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3 max-h-80 bg-bg">
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-2 ${msg.from === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${
                    msg.from === 'bot' ? 'bg-bg-surface border border-border' : 'bg-accent'
                  }`}
                >
                  {msg.from === 'bot'
                    ? <Bot size={14} className="text-accent" />
                    : <User size={14} className="text-bg" />}
                </div>
                <div className="flex flex-col gap-1 max-w-[78%]">
                  <div
                    className={`px-3 py-2 rounded-2xl text-sm leading-snug whitespace-pre-line ${
                      msg.from === 'bot'
                        ? 'bg-bg-surface text-white border border-border rounded-tl-sm'
                        : 'bg-accent text-bg font-medium rounded-tr-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                  {/* Quick replies — only on latest bot message */}
                  {msg.from === 'bot' && msg.quickReplies?.length > 0 && i === messages.length - 1 && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {msg.quickReplies.map((qr) => (
                        <button
                          key={qr}
                          onClick={() => handleUserInput(qr)}
                          className="text-xs px-2.5 py-1 rounded-full border border-accent/40 text-accent hover:bg-accent hover:text-bg transition-colors"
                        >
                          {qr}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="p-3 border-t border-border bg-bg-surface">
            <div className="flex gap-2 items-end">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKey}
                placeholder="Type a message…"
                className="flex-1 rounded-xl border border-border bg-bg px-3 py-2 text-sm text-white placeholder:text-muted focus:outline-none focus:border-accent transition-colors"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim()}
                className="w-9 h-9 rounded-xl bg-accent text-bg flex items-center justify-center hover:bg-accent/90 disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex-shrink-0"
                aria-label="Send"
              >
                <Send size={15} />
              </button>
            </div>
          </div>

        </div>
      )}
    </>
  )
}
