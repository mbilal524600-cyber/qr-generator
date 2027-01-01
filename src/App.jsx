import { useRef, useState } from 'react'
import { QRCodeCanvas } from 'qrcode.react'
import PasswordGenerator from './PasswordGenerator.jsx'
import './App.css'

const COLORS = {
  Black: '#111827',
  Blue: '#2563eb',
  Green: '#16a34a',
  Red: '#dc2626',
}

const SIZES = [128, 256, 512]

function App() {
  const [activeTool, setActiveTool] = useState('home')
  const [input, setInput] = useState('')
  const [generatedValue, setGeneratedValue] = useState('')
  const [color, setColor] = useState('Black')
  const [size, setSize] = useState(256)
  const [error, setError] = useState('')
  const canvasRef = useRef(null)

  function openPasswordGenerator() {
    setActiveTool('password')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function goHome() {
    setActiveTool('home')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleGenerate(event) {
    event.preventDefault()
    const value = input.trim()

    if (!value) {
      setError('Enter a link or text to generate your QR code.')
      return
    }

    setError('')
    setGeneratedValue(value)
  }

  function handleDownload() {
    const canvas = canvasRef.current
    if (!canvas) return

    const link = document.createElement('a')
    link.download = 'qr-code.png'
    link.href = canvas.toDataURL('image/png')
    link.click()
  }

  if (activeTool === 'password') {
    return <PasswordGenerator onBack={goHome} />
  }

  return (
    <main>
      <section className="hero" aria-labelledby="page-title">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />

        <div className="generator-card">
          <header className="card-header">
            <div className="brand-mark" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <p className="eyebrow">Instant QR creator</p>
            <h1 id="page-title">QR Code Generator</h1>
            <p className="subtitle">
              Turn any link or text into a crisp, downloadable QR code in seconds.
            </p>
          </header>

          <form className="generator-form" onSubmit={handleGenerate}>
            <label htmlFor="qr-content">Link or text</label>
            <div className="input-wrap">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M10.6 13.4a4.5 4.5 0 0 0 6.4 0l2-2a4.5 4.5 0 0 0-6.4-6.4l-1.1 1.1M13.4 10.6a4.5 4.5 0 0 0-6.4 0l-2 2a4.5 4.5 0 0 0 6.4 6.4l1.1-1.1" />
              </svg>
              <input
                id="qr-content"
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="https://example.com or any text"
                aria-describedby={error ? 'qr-error' : undefined}
              />
            </div>
            {error && (
              <p className="form-error" id="qr-error" role="alert">
                {error}
              </p>
            )}

            <div className="settings-grid">
              <div className="field">
                <label htmlFor="qr-color">QR color</label>
                <select
                  id="qr-color"
                  value={color}
                  onChange={(event) => setColor(event.target.value)}
                >
                  {Object.keys(COLORS).map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="qr-size">Size</label>
                <select
                  id="qr-size"
                  value={size}
                  onChange={(event) => setSize(Number(event.target.value))}
                >
                  {SIZES.map((option) => (
                    <option key={option} value={option}>
                      {option} × {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button className="generate-button" type="submit">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93 4.93 19.07" />
              </svg>
              Generate QR Code
            </button>
          </form>

          <div className="preview-panel">
            <div className="preview-heading">
              <div>
                <p className="preview-label">Preview</p>
                <p className="preview-status">
                  {generatedValue ? 'Ready to download' : 'Your QR code appears here'}
                </p>
              </div>
              {generatedValue && <span className="ready-dot">Ready</span>}
            </div>

            <div className={`qr-stage ${generatedValue ? 'has-code' : ''}`}>
              {generatedValue ? (
                <QRCodeCanvas
                  ref={canvasRef}
                  value={generatedValue}
                  size={size}
                  fgColor={COLORS[color]}
                  bgColor="#ffffff"
                  level="H"
                  marginSize={2}
                  title="Generated QR code"
                />
              ) : (
                <div className="empty-preview" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3zM15 15h2v2h2v-2h2v6h-6zM11 3h2v2h-2zM11 7h2v2h-2zM3 11h2v2H3zM7 11h2v2H7zM11 11h2v2h-2zM15 11h2v2h-2zM19 11h2v2h-2z" />
                  </svg>
                  <span>Generate to preview</span>
                </div>
              )}
            </div>

            <button
              className="download-button"
              type="button"
              onClick={handleDownload}
              disabled={!generatedValue}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
              </svg>
              Download PNG
            </button>
          </div>
        </div>

        <button
          className="tool-card"
          type="button"
          onClick={openPasswordGenerator}
        >
          <span className="tool-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M7 10V7a5 5 0 0 1 10 0v3M5 10h14v11H5zM12 14v3" />
            </svg>
          </span>
          <span className="tool-card-copy">
            <span className="tool-card-label">New tool</span>
            <strong>Password Generator</strong>
            <small>Create strong random passwords in seconds</small>
          </span>
          <span className="tool-arrow" aria-hidden="true">→</span>
        </button>
      </section>

      <section className="seo-section" aria-labelledby="seo-title">
        <div className="seo-inner">
          <p className="seo-kicker">Simple. Fast. Private.</p>
          <h2 id="seo-title">A free QR code generator for links and text</h2>
          <p className="seo-lead">
            Create a high-quality QR code for a website, contact detail, message,
            Wi-Fi credential, event, or any other text. The QR code is generated
            directly in your browser, so your content stays on your device.
          </p>

          <div className="seo-grid">
            <article>
              <span>01</span>
              <h3>Instant generation</h3>
              <p>
                Enter any URL or text, choose a color and size, then generate your
                QR code with one click.
              </p>
            </article>
            <article>
              <span>02</span>
              <h3>High-resolution PNG</h3>
              <p>
                Download a sharp PNG at 128, 256, or 512 pixels for screens,
                presentations, or print projects.
              </p>
            </article>
            <article>
              <span>03</span>
              <h3>Private by design</h3>
              <p>
                QR codes are created locally in your browser. Your entered links
                and text are never uploaded or stored.
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App