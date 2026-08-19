import { useState, useEffect, useRef } from 'react'
import { CONSOLE_ROWS } from '../data/site.js'

/**
 * The signature hero element: a dark console that "streams" NDIS
 * invoice line items being validated against the price guide.
 * Rows come from CONSOLE_ROWS in src/data/site.js.
 */
export default function ValidationConsole() {
  const [rows, setRows] = useState([])
  const [count, setCount] = useState(0)
  const idx = useRef(0)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const add = () => {
      const row = CONSOLE_ROWS[idx.current % CONSOLE_ROWS.length]
      idx.current += 1
      setCount((c) => c + 1)
      setRows((prev) => {
        const next = [...prev, { row, key: idx.current }]
        return next.length > 6 ? next.slice(next.length - 6) : next
      })
    }
    if (reduce) {
      for (let i = 0; i < 6; i++) add()
      return
    }
    for (let i = 0; i < 3; i++) add()
    const t = setInterval(add, 1900)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="console" aria-label="Live preview of automated NDIS invoice validation">
      <div className="console-bar">
        <span className="dot d1" /><span className="dot d2" /><span className="dot d3" />
        <span className="console-title">invoice-processor — live validation</span>
      </div>
      <div className="console-body">
        <div className="c-head">
          <span>Support item</span>
          <span>Description</span>
          <span className="hide-sm">Region</span>
          <span>Price cap</span>
        </div>
        <div>
          {rows.map(({ row, key }) => (
            <div className="c-row" key={key}>
              <span className="code">{row[0]}</span>
              <span>{row[1]}</span>
              <span className="hide-sm">{row[2]}</span>
              <span className={row[3].startsWith('⚠') ? 'warn' : 'ok'}>{row[3]}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="console-foot">
        <span>{count} line items validated</span>
        <span className="pulse">● checking against Pricing Arrangements 2025–26</span>
      </div>
    </div>
  )
}
