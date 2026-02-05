'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircleIcon, XIcon, SendIcon, UserIcon } from '@/components/ui/icons'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { ChatMessage } from '@/types'

const initialMessages: ChatMessage[] = [
  {
    id: '1',
    role: 'assistant',
    content: "Hello! I'm Smart Motor's AI assistant. How can I help you today with your luxury vehicle?",
    timestamp: new Date().toISOString(),
  },
]

const quickReplies = [
  'What services do you offer?',
  'Book an oil change',
  'Check my service status',
  'Get a price quote',
]

// Simulated AI responses
const getAIResponse = (message: string): string => {
  const lowerMessage = message.toLowerCase()

  if (lowerMessage.includes('oil change') || lowerMessage.includes('service')) {
    return "For your luxury vehicle, we use premium Mobil 1 full synthetic oil as recommended by manufacturers. Our oil change service includes:\n\n• Full synthetic oil replacement\n• OEM oil filter\n• 21-point inspection\n• Fluid top-off\n\nAvailable slots this week:\n• Tomorrow (Thu) - 10:00 AM, 2:00 PM\n• Friday - 9:00 AM\n• Saturday - 11:00 AM, 3:00 PM\n\nWould you like me to book one of these times?"
  }

  if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('quote')) {
    return "I'd be happy to provide a quote! Our pricing depends on your vehicle make and the service required:\n\n**Common Services:**\n• Oil Change: AED 350-600\n• Ceramic Coating: AED 3,000-5,000\n• PPF Installation: AED 5,000-15,000\n• Full Detailing: AED 400-800\n\nFor an accurate quote, could you tell me:\n1. Your car make and model?\n2. What service are you interested in?"
  }

  if (lowerMessage.includes('status') || lowerMessage.includes('car') || lowerMessage.includes('check')) {
    return "I can check your service status! To look up your vehicle, please provide:\n\n• Your registered phone number, or\n• Your booking reference number\n\nOnce verified, I'll show you real-time updates on your vehicle's service progress."
  }

  if (lowerMessage.includes('services') || lowerMessage.includes('offer') || lowerMessage.includes('what')) {
    return "We offer comprehensive services for European luxury vehicles:\n\n**Maintenance & Repair:**\n• Mechanical & Electrical\n• Engine Diagnostics\n• Brake Service\n\n**Protection & Enhancement:**\n• Paint Protection Film (Xpel)\n• Ceramic Coating (Gtechniq)\n• Window Tinting\n\n**Bodywork:**\n• Collision Repair\n• Dent Removal\n• Paint Correction\n\n**Other:**\n• Detailing & Polishing\n• 24/7 Towing\n\nWhich service interests you?"
  }

  if (lowerMessage.includes('hours') || lowerMessage.includes('open') || lowerMessage.includes('location')) {
    return "**Smart Motor Auto Repair**\n\n📍 Musaffah Industrial Area, Abu Dhabi\n\n⏰ **Hours:**\nSaturday - Thursday: 8:00 AM - 6:00 PM\nFriday: Closed\n\n📞 **Contact:**\n+971 2 666 6789\ninfo@smartmotor.ae\n\n🚗 Emergency towing is available 24/7!\n\nWould you like directions to our workshop?"
  }

  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    return "Hello! Welcome to Smart Motor. I'm here to help you with:\n\n• Booking appointments\n• Service information\n• Price quotes\n• Checking service status\n• Answering questions about your car\n\nWhat can I assist you with today?"
  }

  return "I understand you're asking about \"" + message.substring(0, 30) + (message.length > 30 ? '...' : '') + "\". Let me help you with that.\n\nFor the most accurate assistance, could you tell me:\n1. Your car make and model?\n2. What specific help you need?\n\nOr, you can:\n• Call us at +971 2 666 6789\n• Request a callback\n• Visit our workshop in Musaffah"
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages)
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = (message: string) => {
    if (!message.trim()) return

    // Add user message
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: message,
      timestamp: new Date().toISOString(),
    }
    setMessages((prev) => [...prev, userMessage])
    setInputValue('')
    setIsTyping(true)

    // Simulate AI response delay
    setTimeout(() => {
      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: getAIResponse(message),
        timestamp: new Date().toISOString(),
      }
      setMessages((prev) => [...prev, aiResponse])
      setIsTyping(false)
    }, 1000 + Math.random() * 1000)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    handleSendMessage(inputValue)
  }

  return (
    <>
      {/* Chat Toggle Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-24 right-6 z-40 p-4 bg-[#0A2540] text-white rounded-full shadow-lg hover:bg-[#1a3a5c] transition-colors group"
            aria-label="Open chat"
          >
            <MessageCircleIcon size={28} />

            {/* Notification badge */}
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#FF6B35] rounded-full flex items-center justify-center text-xs font-bold">
              1
            </span>

            {/* Tooltip */}
            <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-white text-[#2D3748] px-3 py-2 rounded-lg shadow-md text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              Chat with AI
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-50 w-[380px] max-w-[calc(100vw-48px)] h-[600px] max-h-[calc(100vh-100px)] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-[#0A2540] p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#FF6B35] rounded-full flex items-center justify-center">
                  <MessageCircleIcon size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Smart Motor AI</h3>
                  <p className="text-white/60 text-sm">Online • Ready to help</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 text-white/60 hover:text-white transition-colors"
              >
                <XIcon size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    'flex gap-3',
                    message.role === 'user' ? 'flex-row-reverse' : ''
                  )}
                >
                  {/* Avatar */}
                  <div
                    className={cn(
                      'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0',
                      message.role === 'user'
                        ? 'bg-[#0A2540]'
                        : 'bg-[#FF6B35]'
                    )}
                  >
                    {message.role === 'user' ? (
                      <UserIcon size={16} className="text-white" />
                    ) : (
                      <MessageCircleIcon size={16} className="text-white" />
                    )}
                  </div>

                  {/* Message Bubble */}
                  <div
                    className={cn(
                      'max-w-[80%] p-3 rounded-2xl',
                      message.role === 'user'
                        ? 'bg-[#0A2540] text-white rounded-tr-sm'
                        : 'bg-white text-[#2D3748] rounded-tl-sm shadow-sm'
                    )}
                  >
                    <p className="text-sm whitespace-pre-line">{message.content}</p>
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#FF6B35] flex items-center justify-center">
                    <MessageCircleIcon size={16} className="text-white" />
                  </div>
                  <div className="bg-white p-3 rounded-2xl rounded-tl-sm shadow-sm">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            {messages.length <= 2 && (
              <div className="p-3 border-t border-gray-100 flex flex-wrap gap-2">
                {quickReplies.map((reply) => (
                  <button
                    key={reply}
                    onClick={() => handleSendMessage(reply)}
                    className="px-3 py-1.5 text-sm bg-gray-100 text-[#0A2540] rounded-full hover:bg-gray-200 transition-colors"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <form onSubmit={handleSubmit} className="p-4 border-t border-gray-100">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-grow px-4 py-2 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-[#0A2540] focus:border-transparent text-sm"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim()}
                  className="p-2 bg-[#FF6B35] text-white rounded-full hover:bg-[#ff8c5a] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <SendIcon size={20} />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
