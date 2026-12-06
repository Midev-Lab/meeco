
import { useEffect, useRef, useState } from 'react'
import { Mic, MicOff } from 'lucide-react'

const LiveVoiceWaveform = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const audioContextRef = useRef<AudioContext | null>(null)

  const historyRef = useRef<number[]>(
    Array.from({ length: 300 }, () => 0)
  )

  const [isListening, setIsListening] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')

    if (!canvas || !ctx) return

    let animationId = 0
    let lastUpdate = 0
    let phase = 0

    const samples = new Uint8Array(2048)

    const draw = (time: number) => {
      const width = canvas.clientWidth
      const height = canvas.clientHeight
      const dpr = window.devicePixelRatio || 1

      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)

      // Add new waveform points slowly.
      if (time - lastUpdate >= 100) {
        lastUpdate = time

        if (isListening && analyserRef.current) {
          analyserRef.current.getByteTimeDomainData(samples)

          for (let i = 0; i < 3; i++) {
            const index = Math.floor(
              (i / 2) * (samples.length - 1)
            )

            const value = (samples[index] - 128) / 128
            historyRef.current.push(value)
          }
        } else {
          // Animated preview waveform.
          for (let i = 0; i < 3; i++) {
            phase += 0.12

            const envelope =
              0.15 + Math.abs(Math.sin(phase * 0.16)) * 0.7

            const value =
              (
                Math.sin(phase) * 0.55 +
                Math.sin(phase * 2.4) * 0.25 +
                Math.sin(phase * 0.55) * 0.2
              ) * envelope

            historyRef.current.push(value * 0.35)
          }
        }

        if (historyRef.current.length > 300) {
          historyRef.current.splice(
            0,
            historyRef.current.length - 300
          )
        }
      }

      // Draw one continuous waveform line.
      const points = historyRef.current
      const centerY = height / 2

      ctx.beginPath()

      points.forEach((value, index) => {
        const x = (index / (points.length - 1)) * width
        const y = centerY - value * height * 0.85

        if (index === 0) {
          ctx.moveTo(x, y)
        } else {
          ctx.lineTo(x, y)
        }
      })

      ctx.strokeStyle = getComputedStyle(canvas)
        .getPropertyValue('--color-primary')
        .trim() || '#FFFFFF'

      ctx.lineWidth = 1.8
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      ctx.stroke()

      animationId = requestAnimationFrame(draw)
    }

    animationId = requestAnimationFrame(draw)

    return () => cancelAnimationFrame(animationId)
  }, [isListening])

  const toggleMicrophone = async () => {
    if (isListening) {
      streamRef.current?.getTracks().forEach((track) => track.stop())
      await audioContextRef.current?.close()

      streamRef.current = null
      audioContextRef.current = null
      analyserRef.current = null

      setIsListening(false)
      return
    }

    try {
      setError('')

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      })

      const audioContext = new AudioContext()
      const source = audioContext.createMediaStreamSource(stream)
      const analyser = audioContext.createAnalyser()

      analyser.fftSize = 2048
      analyser.smoothingTimeConstant = 0.75

      source.connect(analyser)

      streamRef.current = stream
      audioContextRef.current = audioContext
      analyserRef.current = analyser

      setIsListening(true)
    } catch {
      setError(
        'Unable to access your microphone. Please allow microphone permission.'
      )
    }
  }

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop())
      audioContextRef.current?.close()
    }
  }, [])

  return (
    <div className="w-full">
      <div className="flex w-full items-center gap-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] p-3">

        {/* Microphone on the left */}
        <button
          type="button"
          onClick={toggleMicrophone}
          aria-label={isListening ? 'Stop microphone' : 'Start microphone'}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] text-[var(--color-primary-foreground)] transition-opacity hover:opacity-80"
        >
          {isListening ? (
            <MicOff size={19} />
          ) : (
            <Mic size={19} />
          )}
        </button>

        {/* Flowing waveform */}
        <div className="relative h-16 min-w-0 flex-1 overflow-hidden">
          <canvas
            ref={canvasRef}
            className="h-full w-full"
          />
        </div>

        {/* Listening status */}
        <span className="shrink-0 text-xs text-[var(--color-text-muted)]">
          {isListening ? 'Listening' : 'Ready'}
        </span>
      </div>

      {error && (
        <p className="mt-3 text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  )
}

export default LiveVoiceWaveform
