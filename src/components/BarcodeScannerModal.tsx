import {BrowserMultiFormatReader, type IScannerControls} from '@zxing/browser';
import {BarcodeFormat, DecodeHintType} from '@zxing/library';
import {Camera, Flashlight, RefreshCw, ScanBarcode} from 'lucide-react';
import React, {useEffect, useRef, useState} from 'react';
import {DraggableModal} from './DraggableModal';

interface BarcodeScannerModalProps {
  open: boolean;
  onClose: () => void;
  onDetected: (code: string) => void;
  title?: string;
  subtitle?: string;
}

interface NativeBarcodeDetector {
  detect: (source: ImageBitmapSource) => Promise<Array<{rawValue?: string}>>;
}

function playScanBeep(): void {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as {webkitAudioContext?: typeof AudioContext}).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1040, ctx.currentTime);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.13);
    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 250);
  } catch {
    // ignore audio failure
  }
}

export const BarcodeScannerModal: React.FC<BarcodeScannerModalProps> = ({
  open,
  onClose,
  onDetected,
  title = 'Scan Barcode / QR',
  subtitle = 'Point camera at medicine box or strip barcode (works 100% offline)',
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const zxingControlsRef = useRef<IScannerControls | null>(null);
  const rafRef = useRef<number | null>(null);
  const handledRef = useRef(false);

  const [facing, setFacing] = useState<'environment' | 'user'>('environment');
  const [torchSupported, setTorchSupported] = useState(false);
  const [torchOn, setTorchOn] = useState(false);
  const [camError, setCamError] = useState('');
  const [manualCode, setManualCode] = useState('');

  const stopCamera = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (zxingControlsRef.current) {
      try {
        zxingControlsRef.current.stop();
      } catch {
        // ignore
      }
      zxingControlsRef.current = null;
    }
    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) {
        try {
          track.stop();
        } catch {
          // ignore
        }
      }
      streamRef.current = null;
    }
    setTorchOn(false);
    setTorchSupported(false);
  };

  useEffect(() => {
    if (!open) {
      stopCamera();
      return;
    }

    handledRef.current = false;
    setCamError('');
    setManualCode('');

    let cancelled = false;

    const handleCode = (raw: string) => {
      const clean = raw.trim();
      if (!clean || handledRef.current || cancelled) return;
      handledRef.current = true;
      playScanBeep();
      stopCamera();
      onDetected(clean);
    };

    const startScanner = async () => {
      if (!navigator.mediaDevices?.getUserMedia) {
        setCamError('Camera API unavailable here. Type or use USB/Bluetooth scanner below.');
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: {ideal: facing},
            width: {ideal: 1280},
            height: {ideal: 720},
          },
          audio: false,
        });

        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }

        streamRef.current = stream;
        const video = videoRef.current;
        if (!video) return;
        video.srcObject = stream;
        await video.play().catch(() => {});

        // Check flashlight / torch support
        const track = stream.getVideoTracks()[0];
        const caps = track?.getCapabilities ? (track.getCapabilities() as {torch?: boolean}) : {};
        setTorchSupported(Boolean(caps?.torch));

        // Prefer native Android WebView / Chrome BarcodeDetector when available
        const DetectorCtor = (
          window as unknown as {
            BarcodeDetector?: new (opts?: {formats?: string[]}) => NativeBarcodeDetector;
          }
        ).BarcodeDetector;

        if (DetectorCtor) {
          try {
            const detector = new DetectorCtor({
              formats: [
                'ean_13',
                'ean_8',
                'code_128',
                'code_39',
                'upc_a',
                'upc_e',
                'itf',
                'codabar',
                'qr_code',
              ],
            });

            let lastCheck = 0;
            const scanLoop = async (ts: number) => {
              if (cancelled || handledRef.current) return;
              if (ts - lastCheck >= 140 && video.readyState >= 2) {
                lastCheck = ts;
                try {
                  const hits = await detector.detect(video);
                  if (hits.length > 0 && hits[0].rawValue) {
                    handleCode(hits[0].rawValue);
                    return;
                  }
                } catch {
                  // ignore frame error
                }
              }
              rafRef.current = requestAnimationFrame(scanLoop);
            };
            rafRef.current = requestAnimationFrame(scanLoop);
            return;
          } catch {
            // Fall through to ZXing offline decoder
          }
        }

        // Offline JS fallback via @zxing/browser
        const hints = new Map<DecodeHintType, unknown>();
        hints.set(DecodeHintType.POSSIBLE_FORMATS, [
          BarcodeFormat.EAN_13,
          BarcodeFormat.EAN_8,
          BarcodeFormat.CODE_128,
          BarcodeFormat.CODE_39,
          BarcodeFormat.UPC_A,
          BarcodeFormat.UPC_E,
          BarcodeFormat.ITF,
          BarcodeFormat.QR_CODE,
        ]);
        const reader = new BrowserMultiFormatReader(hints, {delayBetweenScanAttempts: 160});
        const controls = await reader.decodeFromStream(stream, video, (result) => {
          if (result) {
            handleCode(result.getText());
          }
        });
        if (cancelled) {
          controls.stop();
        } else {
          zxingControlsRef.current = controls;
        }
      } catch (err) {
        if (!cancelled) {
          const msg = (err as Error)?.message || 'Camera permission denied or unavailable';
          setCamError(`${msg}. You can enter barcode manually below.`);
        }
      }
    };

    startScanner();

    return () => {
      cancelled = true;
      stopCamera();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, facing]);

  const toggleTorch = async () => {
    const track = streamRef.current?.getVideoTracks()[0];
    if (!track) return;
    const next = !torchOn;
    try {
      await track.applyConstraints({advanced: [{torch: next} as MediaTrackConstraintSet]});
      setTorchOn(next);
    } catch {
      setTorchSupported(false);
    }
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = manualCode.trim();
    if (!clean) return;
    stopCamera();
    onDetected(clean);
  };

  return (
    <DraggableModal open={open} onClose={onClose} title={title} subtitle={subtitle} size="sm" zIndex={130}>
      <div className="space-y-3.5">
        <div className="relative rounded-2xl overflow-hidden bg-slate-950 aspect-[4/3] flex items-center justify-center border border-slate-800">
          <video ref={videoRef} muted playsInline autoPlay className="w-full h-full object-cover" />

          {/* Viewfinder Reticle */}
          {!camError && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="w-4/5 max-w-[260px] h-28 rounded-xl border-2 border-teal-400/90 shadow-[0_0_0_9999px_rgba(2,6,23,0.42)] relative">
                <div className="absolute inset-x-2 top-1/2 h-0.5 bg-rose-500/80 animate-pulse" />
              </div>
            </div>
          )}

          {camError && (
            <div className="absolute inset-0 p-4 flex flex-col items-center justify-center text-center bg-slate-900/95 text-slate-200 gap-2">
              <Camera className="w-8 h-8 text-amber-400" />
              <p className="text-xs font-medium leading-relaxed">{camError}</p>
            </div>
          )}

          {/* Camera Controls */}
          <div className="absolute bottom-2.5 right-2.5 flex items-center gap-2">
            {torchSupported && (
              <button
                type="button"
                onClick={toggleTorch}
                className={`min-h-[38px] px-3 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 backdrop-blur-md ${
                  torchOn ? 'bg-amber-500 text-slate-950' : 'bg-slate-900/80 text-white border border-white/20'
                }`}
              >
                <Flashlight className="w-4 h-4" />
                <span>{torchOn ? 'Flash On' : 'Flash'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setFacing((f) => (f === 'environment' ? 'user' : 'environment'))}
              className="min-h-[38px] px-3 rounded-xl bg-slate-900/80 text-white border border-white/20 text-xs font-bold inline-flex items-center gap-1.5 backdrop-blur-md"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Flip</span>
            </button>
          </div>
        </div>

        {/* Manual / Hardware Scanner Fallback */}
        <form onSubmit={handleManualSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <ScanBarcode className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={manualCode}
              onChange={(e) => setManualCode(e.target.value)}
              placeholder="Or type / USB-scan barcode..."
              className="w-full min-h-[44px] pl-9 pr-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>
          <button
            type="submit"
            className="min-h-[44px] px-4 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shrink-0"
          >
            Find
          </button>
        </form>
      </div>
    </DraggableModal>
  );
};
