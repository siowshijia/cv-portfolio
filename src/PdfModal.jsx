
import { useEffect, useRef, useState } from 'react'

// PDF viewer with loading indicator
function PdfViewer({ item }) {
  const [isLoading, setIsLoading] = useState(true)

  return (
    <div className="pdf-viewer" aria-busy={isLoading}>
      {isLoading && (
        <div className="pdf-loader" role="status">
          <div className="pdf-spinner" aria-hidden="true" />
          <span>Loading PDF...</span>
        </div>
      )}

      <iframe
        src={item.file}
        title={item.label}
        onLoad={() => setIsLoading(false)}
      />
    </div>
  )
}

// Popup that shows a PDF
export default function PdfModal({ item, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    if (!item) return

    const onKey = (e) => e.key === 'Escape' && onClose()

    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [item, onClose])

  if (!item) return null

  return (
    <div className="modal" onClick={onClose}>
      <div
        className="modal-box"
        role="dialog"
        aria-modal="true"
        aria-label={item.label}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-bar">
          <strong>
            {item.label.replace('View ', 'Sacred Saturn – ')}
          </strong>

          <span>
            <a
              href={item.file}
              target="_blank"
              rel="noreferrer"
            >
              Open in new tab
            </a>

            <button ref={closeRef} onClick={onClose}>
              Close
            </button>
          </span>
        </div>

        <PdfViewer key={item.file} item={item} />
      </div>
    </div>
  )
}
