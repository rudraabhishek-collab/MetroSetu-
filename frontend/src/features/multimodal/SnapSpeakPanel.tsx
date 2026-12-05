import { useState } from 'react';
import { analyzeAudio, analyzeImage, type AnalyzeResponse } from '@/api/analyze';
import { AlertBanner } from '@/components/ui';
import { ImageCaptureControl } from './ImageCaptureControl';
import { VoiceInputControl } from './VoiceInputControl';
import {
  ExtractionConfirmModal,
  type ConfirmedExtractionPayload,
} from './ExtractionConfirmModal';

export interface SnapSpeakPanelProps {
  onApplyConfirmed: (payload: ConfirmedExtractionPayload) => void;
  disabled?: boolean;
}

/**
 * Combines Snap (image upload/camera) and Speak (voice capture) controls with
 * a mandatory user confirmation step before applying extracted values.
 */
export function SnapSpeakPanel({ onApplyConfirmed, disabled = false }: SnapSpeakPanelProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [pendingResult, setPendingResult] = useState<AnalyzeResponse | null>(null);

  const handleAnalyzeImage = async (file: File) => {
    setIsAnalyzing(true);
    setAnalysisError(null);
    try {
      const result = await analyzeImage(file);
      setPendingResult(result);
    } catch (err) {
      setAnalysisError(err instanceof Error ? err.message : 'Unable to analyze photo.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleAudioCaptured = async (blob: Blob) => {
    setIsAnalyzing(true);
    setAnalysisError(null);
    try {
      const result = await analyzeAudio(blob);
      setPendingResult(result);
    } catch (err) {
      setAnalysisError(err instanceof Error ? err.message : 'Unable to analyze voice recording.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleConfirm = (payload: ConfirmedExtractionPayload) => {
    setPendingResult(null);
    onApplyConfirmed(payload);
  };

  return (
    <section aria-label="Snap and Speak multimodal input" className="space-y-3">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <ImageCaptureControl
          onAnalyzeImage={handleAnalyzeImage}
          isProcessing={isAnalyzing}
          disabled={disabled}
        />
        <VoiceInputControl
          onAudioCaptured={handleAudioCaptured}
          isProcessing={isAnalyzing}
          disabled={disabled}
        />
      </div>

      {analysisError ? (
        <AlertBanner tone="error" title="Analysis failed">
          {analysisError}
        </AlertBanner>
      ) : null}

      {pendingResult ? (
        <ExtractionConfirmModal
          isOpen
          sourceType={pendingResult.sourceType}
          extracted={pendingResult.extracted}
          suggestedTarget={pendingResult.suggestedTarget}
          onConfirm={handleConfirm}
          onCancel={() => setPendingResult(null)}
        />
      ) : null}
    </section>
  );
}
