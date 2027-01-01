import { useEffect, useRef, useState } from 'react'
import './App.css'

const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz'
const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const NUMBERS = '0123456789'
const SYMBOLS = '!@#$%^&*()-_=+[]{};:,.<>?'

function randomIndex(max) {
  if (max <= 0) return 0

  const limit = Math.floor(0xffffffff / max) * max
  const values = new Uint32Array(1)

  do {
    crypto.getRandomValues(values)
  } while (values[0] >= limit)

  return values[0] % max
}

function randomCharacter(characters) {
  return characters[randomIndex(characters.length)]
}

function shuffle(characters) {
  const result = [...characters]

  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = randomIndex(index + 1)
    ;[result[index], result[swapIndex]] = [result[swapIndex], result[index]]
  }

  return result
}

function PasswordGenerator({ onBack }) {
  const [length, setLength] = useState(16)
  const [uppercase, setUppercase] = useState(true)
  const [numbers, setNumbers] = useState(true)
  const [symbols, setSymbols] = useState(true)
  const [password, setPassword] = useState('')
  const [copyStatus, setCopyStatus] = useState('')
  const copyTimer = useRef(null)

  useEffect(() => {
    return () => {
      if (copyTimer.current) clearTimeout(copyTimer.current)
    }
  }, [])

  function handleGenerate() {
    const requiredGroups = [LOWERCASE]
    const allCharacters = [LOWERCASE]

    if (uppercase) {
      requiredGroups.push(UPPERCASE)
      allCharacters.push(UPPERCASE)
    }
    if (numbers) {
      requiredGroups.push(NUMBERS)
      allCharacters.push(NUMBERS)
    }
    if (symbols) {
      requiredGroups.push(SYMBOLS)
      allCharacters.push(SYMBOLS)
    }

    const characterPool = allCharacters.join('')
    const generated = requiredGroups.map(randomCharacter)

    while (generated.length < length) {
      generated.push(randomCharacter(characterPool))
    }

    setPassword(shuffle(generated).join(''))
    setCopyStatus('')
  }

  async function handleCopy() {
    if (!password) return

    try {
      await navigator.clipboard.writeText(password)
      setCopyStatus('Copied!')
    } catch {
      const textArea = document.createElement('textarea')
      textArea.value = password
      textArea.style.position = 'fixed'
      textArea.style.opacity = '0'
      document.body.appendChild(textArea)
      textArea.select()

      const copied = document.execCommand('copy')
      textArea.remove()

      if (copied) {
        setCopyStatus('Copied!')
      } else {
        setCopyStatus('Copy failed. Select the password and copy manually.')
      }
    }

    if (copyTimer.current) clearTimeout(copyTimer.current)
    copyTimer.current = setTimeout(() => setCopyStatus(''), 2200)
  }

  return (
    <main>
      <section className="hero" aria-labelledby="password-title">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />

        <div className="generator-card password-card">
          <header className="card-header">
            <button className="back-button" type="button" onClick={onBack}>
              ← Back to Home
            </button>
            <div className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 10V7a5 5 0 0 1 10 0v3M5 10h14v11H5zM12 14v3" />
              </svg>
            </div>
            <p className="eyebrow">Strong password creator</p>
            <h1 id="password-title">Password Generator</h1>
            <p className="subtitle">
              Create a secure random password with the length and characters you need.
            </p>
          </header>

          <div className="password-form">
            <div>
              <div className="length-heading">
                <label htmlFor="password-length">Password length</label>
                <span className="length-value">{length}</span>
              </div>
              <input
                className="length-slider"
                id="password-length"
                type="range"
                min="6"
                max="30"
                value={length}
                onChange={(event) => setLength(Number(event.target.value))}
              />
            </div>

            <div className="checkbox-grid">
              <label className="checkbox-option">
                <input
                  type="checkbox"
                  checked={uppercase}
                  onChange={(event) => setUppercase(event.target.checked)}
                />
                Uppercase Letters
              </label>
              <label className="checkbox-option">
                <input
                  type="checkbox"
                  checked={numbers}
                  onChange={(event) => setNumbers(event.target.checked)}
                />
                Numbers
              </label>
              <label className="checkbox-option">
                <input
                  type="checkbox"
                  checked={symbols}
                  onChange={(event) => setSymbols(event.target.checked)}
                />
                Symbols
              </label>
            </div>

            <button className="generate-button" type="button" onClick={handleGenerate}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93 4.93 19.07" />
              </svg>
              Generate Password
            </button>

            <div className="password-output-wrap">
              <div
                className={`password-output ${password ? '' : 'empty'}`}
                aria-live="polite"
              >
                {password || 'Your strong password will appear here'}
              </div>
              <button
                className="copy-button"
                type="button"
                onClick={handleCopy}
                disabled={!password}
              >
                {copyStatus === 'Copied!' ? 'Copied!' : 'Copy Password'}
              </button>
              <p
                className={`copy-status ${copyStatus.includes('failed') ? 'error' : ''}`}
                role="status"
              >
                {copyStatus}
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default PasswordGenerator
