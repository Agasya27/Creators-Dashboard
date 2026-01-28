import React, { useState, useCallback, useEffect, useRef } from 'react';
import { X, Check, Upload, HelpCircle, Play, Copy, AlertTriangle } from 'lucide-react';
import videoPreview from '@/assets/video-preview.jpg';
import thumbnail1 from '@/assets/thumbnail-1.jpg';
import thumbnail2 from '@/assets/thumbnail-2.jpg';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type Step = 'upload' | 'details' | 'elements' | 'visibility';

const steps: { id: Step; label: string }[] = [
  { id: 'upload', label: 'Upload' },
  { id: 'details', label: 'Details' },
  { id: 'elements', label: 'Video elements' },
  { id: 'visibility', label: 'Visibility' },
];

const UploadModal: React.FC<UploadModalProps> = ({ isOpen, onClose }) => {
  const [currentStep, setCurrentStep] = useState<Step>('details');
  const [title, setTitle] = useState('My Amazing New Video Project');
  const [description, setDescription] = useState('In this video, I will show you how to build a...');
  const [selectedThumbnail, setSelectedThumbnail] = useState(0);
  const [uploadProgress, setUploadProgress] = useState(45);
  const [isDragging, setIsDragging] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  // Simulate upload progress
  useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.random() * 2;
      });
    }, 500);
    return () => clearInterval(interval);
  }, [isOpen]);

  // Trap focus within modal
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleNext = useCallback(() => {
    const currentIndex = steps.findIndex(s => s.id === currentStep);
    if (currentIndex < steps.length - 1) {
      setCurrentStep(steps[currentIndex + 1].id);
    }
  }, [currentStep]);

  const handleBack = useCallback(() => {
    const currentIndex = steps.findIndex(s => s.id === currentStep);
    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1].id);
    }
  }, [currentStep]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    // Simulate file upload
    setCurrentStep('details');
  };

  if (!isOpen) return null;

  const currentStepIndex = steps.findIndex(s => s.id === currentStep);

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 animate-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="upload-modal-title"
    >
      <div 
        ref={modalRef}
        className="w-full max-w-4xl max-h-[85vh] bg-card rounded-md shadow-lg overflow-hidden flex flex-col animate-modal-content"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <h2 id="upload-modal-title" className="text-sm font-medium text-foreground">
            Upload videos
          </h2>
          <div className="flex items-center gap-1">
            <button 
              className="p-1.5 hover:bg-accent rounded-md"
              aria-label="Report issue"
            >
              <AlertTriangle size={16} className="text-muted-foreground" />
            </button>
            <button 
              onClick={onClose}
              className="p-1.5 hover:bg-accent rounded-md"
              aria-label="Close modal"
            >
              <X size={16} className="text-muted-foreground" />
            </button>
          </div>
        </div>

        {/* Stepper */}
        <div className="px-6 py-3 border-b border-border">
          <div className="flex items-center justify-center max-w-md mx-auto">
            {steps.map((step, index) => (
              <React.Fragment key={step.id}>
                <div className="flex flex-col items-center">
                  <div className={`stepper-step ${
                    index < currentStepIndex ? 'completed' : 
                    index === currentStepIndex ? 'active' : 'inactive'
                  }`}>
                    {index < currentStepIndex ? (
                      <Check size={14} />
                    ) : (
                      <span>{index + 1}</span>
                    )}
                  </div>
                  <span className={`text-[11px] mt-1.5 ${
                    index === currentStepIndex ? 'text-foreground font-medium' : 'text-muted-foreground'
                  }`}>
                    {step.label}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div className={`stepper-line ${index < currentStepIndex ? 'completed' : ''}`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5">
          {currentStep === 'upload' && (
            <div 
              className={`border border-dashed rounded-md p-10 text-center ${
                isDragging ? 'border-primary bg-primary/5' : 'border-border'
              }`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <Upload size={40} className="mx-auto mb-3 text-muted-foreground" />
              <p className="text-sm font-medium text-foreground mb-1">Drag and drop video files to upload</p>
              <p className="text-xs text-muted-foreground mb-4">Your videos will be private until you publish them.</p>
              <button className="btn-primary text-sm">Select files</button>
            </div>
          )}

          {currentStep === 'details' && (
            <div className="flex gap-6">
              <div className="flex-1 space-y-5">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-medium text-foreground">Details</h3>
                  <button className="text-primary text-xs hover:underline">Reuse details</button>
                </div>

                {/* Title */}
                <div>
                  <label className="block text-xs text-muted-foreground mb-1.5">
                    Title (required)
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      maxLength={100}
                      className="input-field w-full pr-8 text-sm"
                      aria-label="Video title"
                    />
                    <button className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                      <HelpCircle size={14} />
                    </button>
                  </div>
                  <span className="text-[11px] text-muted-foreground mt-1 block text-right">
                    {title.length}/100
                  </span>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-xs text-muted-foreground mb-1.5">
                    Description
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    maxLength={5000}
                    rows={4}
                    className="input-field w-full resize-none text-sm"
                    aria-label="Video description"
                  />
                  <span className="text-[11px] text-muted-foreground mt-1 block text-right">
                    {description.length}/5000
                  </span>
                </div>

                {/* Thumbnail */}
                <div>
                  <h4 className="text-xs font-medium text-foreground mb-1.5">Thumbnail</h4>
                  <p className="text-[11px] text-muted-foreground mb-3">
                    Select or upload a picture that shows what's in your video.
                  </p>
                  <div className="flex gap-3">
                    <button 
                      className="w-28 h-16 border border-dashed border-border rounded-md flex flex-col items-center justify-center hover:border-muted-foreground"
                      aria-label="Upload thumbnail"
                    >
                      <Upload size={16} className="text-muted-foreground mb-0.5" />
                      <span className="text-[10px] text-muted-foreground">Upload</span>
                    </button>
                    {[thumbnail1, thumbnail2].map((thumb, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedThumbnail(index)}
                        className={`w-28 h-16 rounded-md overflow-hidden border ${
                          selectedThumbnail === index ? 'border-primary' : 'border-transparent'
                        }`}
                        aria-label={`Select thumbnail ${index + 1}`}
                        aria-pressed={selectedThumbnail === index}
                      >
                        <img src={thumb} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Playlists */}
                <div>
                  <label className="block text-xs text-muted-foreground mb-1.5">
                    Playlists
                  </label>
                  <select className="input-field w-full text-sm" aria-label="Select playlist">
                    <option>Select</option>
                    <option>Tutorials</option>
                    <option>Vlogs</option>
                  </select>
                  <span className="text-[11px] text-muted-foreground mt-1 block">
                    Add your video to one or more playlists.
                  </span>
                </div>
              </div>

              {/* Preview */}
              <div className="w-64 shrink-0">
                <div className="bg-muted rounded-md overflow-hidden">
                  <div className="relative aspect-video">
                    <img 
                      src={videoPreview} 
                      alt="Video preview" 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-black/50 flex items-center justify-center">
                        <Play size={20} className="text-white ml-0.5" />
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-muted">
                      <div className="h-full bg-destructive" style={{ width: '30%' }} />
                    </div>
                  </div>
                  <div className="p-3 space-y-2">
                    <div>
                      <span className="text-[10px] text-muted-foreground">Video Link</span>
                      <div className="flex items-center gap-1.5">
                        <a href="#" className="text-primary text-xs hover:underline">youtu.be/xJ9d2...</a>
                        <button className="text-muted-foreground hover:text-foreground" aria-label="Copy link">
                          <Copy size={12} />
                        </button>
                      </div>
                    </div>
                    <div>
                      <span className="text-[10px] text-muted-foreground">Filename</span>
                      <p className="text-xs text-foreground">my_amazing_video.mp4</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentStep === 'elements' && (
            <div className="text-center py-10">
              <h3 className="text-sm font-medium text-foreground mb-1">Video Elements</h3>
              <p className="text-xs text-muted-foreground">Add cards, end screens, and subtitles to your video.</p>
            </div>
          )}

          {currentStep === 'visibility' && (
            <div className="text-center py-10">
              <h3 className="text-sm font-medium text-foreground mb-1">Visibility</h3>
              <p className="text-xs text-muted-foreground">Choose when to publish and who can see your video.</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-border">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <div className="w-3 h-3 rounded-full border-2 border-primary border-t-transparent animate-spin" />
            <span>Uploading: {uploadProgress.toFixed(0)}%</span>
            <span>· 3 min left</span>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={handleBack}
              className="btn-secondary text-sm"
              disabled={currentStepIndex === 0}
            >
              Back
            </button>
            <button 
              onClick={handleNext}
              className="btn-primary text-sm"
            >
              {currentStepIndex === steps.length - 1 ? 'Publish' : 'Next'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadModal;
