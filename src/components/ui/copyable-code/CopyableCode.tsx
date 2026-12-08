import { Check, Clipboard, LoaderCircle } from 'lucide-react'
import { useMemo, useState } from 'react'
import { cn } from '../../../lib/cn'

type CopyableCodeProps = {
  code: string
  language?: string
  title?: string
  className?: string
  loading?: boolean
  error?: string
}

function highlightLine(line: string) {
  const tokenPattern = /(\/\/.*$|`[^`]*`|"[^"\\]*(?:\\.[^"\\]*)*"|'[^'\\]*(?:\\.[^'\\]*)*'|\b(?:const|let|function|return|export|import|from|type|interface|async|await|new|true|false|null|undefined)\b|\b\d+(?:\.\d+)?\b|[{}()[\],.:;])/g
  const parts = line.split(tokenPattern)

  return parts.map((part, index) => {
    if (!part) return null
    let className = 'code-content'
    if (part.startsWith('//')) className = 'syntax-comment'
    else if (/^[`"']/.test(part)) className = 'syntax-string'
    else if (/^(const|let|function|return|export|import|from|type|interface|async|await|new|true|false|null|undefined)$/.test(part)) className = 'syntax-keyword'
    else if (/^\d/.test(part)) className = 'syntax-number'
    else if (/^[{}()[\],.:;]/.test(part)) className = 'syntax-punctuation'
    return <span className={className} key={`${part}-${index}`}>{part}</span>
  })
}

export function CopyableCode({ code, language = 'tsx', title = 'usage.tsx', className, loading = false, error }: CopyableCodeProps) {
  const [copied, setCopied] = useState(false)
  const [announcement, setAnnouncement] = useState('')
  const lines = useMemo(() => code.split('\n'), [code])

  async function copyCode() {
    if (loading || error) return
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setAnnouncement('Code copied to clipboard')
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setAnnouncement('Copy failed. Select the code manually.')
    }
  }

  return (
    <section className={cn('code-block', className)} aria-label={`${title} code example`}>
      <div className="code-header">
        <span className="code-label">{title} · {language}</span>
        <button className="code-copy" type="button" onClick={copyCode} disabled={loading || Boolean(error)} aria-label={copied ? 'Code copied' : 'Copy code'}>
          {loading ? <LoaderCircle size={12} className="animate-spin" /> : copied ? <Check size={12} /> : <Clipboard size={12} />}
          {loading ? 'Committing' : copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      {error ? (
        <div className="error-state" role="alert"><span>{error}</span></div>
      ) : loading ? (
        <div className="loading-state" role="status"><LoaderCircle /><span>Preparing example…</span></div>
      ) : (
        <div className="code-body" tabIndex={0}>
          {lines.map((line, index) => (
            <div className="code-line" key={`${index}-${line}`}>
              <span className="code-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <code className="code-content">{highlightLine(line)}</code>
            </div>
          ))}
        </div>
      )}
      <span className="live-region" role="status" aria-live="polite">{announcement}</span>
    </section>
  )
}
