import { useState } from 'react'

type Mode = 'calculator' | 'convert'

const keys = [
  { label: '2nd', action: 'noop', kind: 'function' },
  { label: 'deg', action: 'noop', kind: 'function' },
  { label: 'sin', action: 'function', kind: 'function' },
  { label: 'cos', action: 'function', kind: 'function' },
  { label: 'tan', action: 'function', kind: 'function' },
  { label: 'ln', action: 'function', kind: 'function' },
  { label: 'log', action: 'function', kind: 'function' },
  { label: 'π', action: 'pi', kind: 'function' },
  { label: 'e', action: 'e', kind: 'function' },
  { label: '⌫', action: 'backspace', kind: 'action' },
  { label: 'AC', action: 'clear', kind: 'action' },
  { label: '(', action: 'append', kind: 'function' },
  { label: ')', action: 'append', kind: 'function' },
  { label: '%', action: 'append', kind: 'function' },
  { label: '÷', action: 'operator', kind: 'operator' },
  { label: '7', action: 'append', kind: 'number' },
  { label: '8', action: 'append', kind: 'number' },
  { label: '9', action: 'append', kind: 'number' },
  { label: '×', action: 'operator', kind: 'operator' },
  { label: '4', action: 'append', kind: 'number' },
  { label: '5', action: 'append', kind: 'number' },
  { label: '6', action: 'append', kind: 'number' },
  { label: '−', action: 'operator', kind: 'operator' },
  { label: '1', action: 'append', kind: 'number' },
  { label: '2', action: 'append', kind: 'number' },
  { label: '3', action: 'append', kind: 'number' },
  { label: '+', action: 'operator', kind: 'operator' },
  { label: '±', action: 'negate', kind: 'number' },
  { label: '0', action: 'append', kind: 'number' },
  { label: '.', action: 'append', kind: 'number' },
  { label: '=', action: 'evaluate', kind: 'equals' },
] as const

function evaluate(expression: string): string {
  const normalized = expression.replaceAll('×', '*').replaceAll('÷', '/').replaceAll('−', '-')
  try {
    const tokens = normalized.match(/\d*\.?\d+|[()+\-*/%]/g)
    if (!tokens || tokens.join('') !== normalized.replaceAll(' ', '')) throw new Error('Invalid expression')
    let position = 0
    const consume = () => tokens[position++]
    const factor = (): number => {
      const token = consume()
      if (token === '+') return factor()
      if (token === '-') return -factor()
      if (token === '(') {
        const value = expressionNode()
        if (consume() !== ')') throw new Error('Missing closing parenthesis')
        return value
      }
      const value = Number(token)
      if (!Number.isFinite(value)) throw new Error('Invalid number')
      return value
    }
    const term = (): number => {
      let value = factor()
      while (['*', '/', '%'].includes(tokens[position])) {
        const operator = consume()
        const right = factor()
        value = operator === '*' ? value * right : operator === '/' ? value / right : value % right
      }
      return value
    }
    const expressionNode = (): number => {
      let value = term()
      while (['+', '-'].includes(tokens[position])) {
        value = consume() === '+' ? value + term() : value - term()
      }
      return value
    }
    const result = expressionNode()
    if (position !== tokens.length) throw new Error('Unexpected token')
    return Number.isFinite(result) ? String(result) : 'Error'
  } catch {
    return 'Error'
  }
}

export default function App() {
  const [mode, setMode] = useState<Mode>('calculator')
  const [display, setDisplay] = useState('0')

  function press(label: string, action: string) {
    if (action === 'clear') return setDisplay('0')
    if (action === 'backspace') return setDisplay((value) => value.length > 1 ? value.slice(0, -1) : '0')
    if (action === 'evaluate') return setDisplay(evaluate(display))
    if (action === 'negate') return setDisplay((value) => value === '0' ? '0' : value.startsWith('-') ? value.slice(1) : `-${value}`)
    if (action === 'pi') return setDisplay((value) => value === '0' ? '3.141592653589793' : `${value}3.141592653589793`)
    if (action === 'e') return setDisplay((value) => value === '0' ? '2.718281828459045' : `${value}2.718281828459045`)
    if (action === 'function') return setDisplay('Feature coming soon')
    setDisplay((value) => value === '0' || value === 'Error' ? label : `${value}${label}`)
  }

  return (
    <main className="app-shell">
      <header>
        <p className="eyebrow">PLACE</p>
        <h1>Calculator</h1>
      </header>
      <nav aria-label="Calculator mode">
        <button className={mode === 'calculator' ? 'selected' : ''} onClick={() => setMode('calculator')}>Calculator</button>
        <button className={mode === 'convert' ? 'selected' : ''} onClick={() => setMode('convert')}>Convert</button>
      </nav>
      {mode === 'calculator' ? (
        <section className="calculator" aria-label="Scientific calculator">
          <output aria-live="polite">{display}</output>
          <div className="keypad">
            {keys.map((key) => <button key={key.label} className={key.kind} onClick={() => press(key.label, key.action)}>{key.label}</button>)}
          </div>
        </section>
      ) : (
        <section className="converter" aria-label="Unit converter">
          <p>Unit conversion is ready for the first selected categories.</p>
          <div className="conversion-card"><label>Length<input inputMode="decimal" defaultValue="1" aria-label="Length value" /></label><span>metres</span><strong>= 3.28084 ft</strong></div>
          <p className="hint">Future categories: temperature, weight, volume, data, and currencies if an offline source is chosen.</p>
        </section>
      )}
      <footer>All calculations stay on this device.</footer>
    </main>
  )
}
