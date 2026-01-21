'use client'

import { useEffect } from 'react'

export default function ChatbotWidget() {
  useEffect(() => {
    // Load chatbot script
    const script = document.createElement('script')
    script.src = '/chatbot-embed.js'
    script.async = true
    document.body.appendChild(script)

    return () => {
      // Cleanup
      if (script.parentNode) {
        script.parentNode.removeChild(script)
      }
      // Remove chatbot widget if it exists
      const widget = document.getElementById('chatbot-widget')
      if (widget) {
        widget.remove()
      }
    }
  }, [])

  return null
}
