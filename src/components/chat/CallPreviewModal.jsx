import { useState } from 'react';
import { Mic, MicOff, PhoneOff, Video, VideoOff } from 'lucide-react';
import { Avatar, Badge, Button, Modal } from '../common';

export function CallPreviewModal({ isOpen, mode = 'voice', targetName = 'Contact', avatar, onClose }) {
  const [muted, setMuted] = useState(false);
  const [cameraOn, setCameraOn] = useState(mode === 'video');

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={mode === 'video' ? 'Video Call Preview' : 'Voice Call Preview'}
      subtitle="Frontend UI simulation — live WebRTC audio/video is not connected."
      size="sm"
    >
      <div className="stack-md" style={{ justifyItems: 'center', textAlign: 'center', padding: '1rem 0' }}>
        <Avatar src={avatar} alt={targetName} size="lg" status="online" />
        <div>
          <h3>{targetName}</h3>
          <Badge tone="cyan">
            {cameraOn ? 'Simulated Video Active' : 'Simulated Audio Preview'}
          </Badge>
        </div>

        <div className="flex-row" style={{ marginTop: '0.5rem' }}>
          <Button
            variant={muted ? 'danger' : 'secondary'}
            onClick={() => setMuted((prev) => !prev)}
          >
            {muted ? <MicOff size={16} aria-hidden="true" /> : <Mic size={16} aria-hidden="true" />}
            <span>{muted ? 'Unmute' : 'Mute'}</span>
          </Button>

          {mode === 'video' && (
            <Button
              variant={!cameraOn ? 'danger' : 'secondary'}
              onClick={() => setCameraOn((prev) => !prev)}
            >
              {cameraOn ? <Video size={16} aria-hidden="true" /> : <VideoOff size={16} aria-hidden="true" />}
              <span>{cameraOn ? 'Camera On' : 'Camera Off'}</span>
            </Button>
          )}

          <Button variant="danger" onClick={onClose}>
            <PhoneOff size={16} aria-hidden="true" />
            <span>End Preview</span>
          </Button>
        </div>
      </div>
    </Modal>
  );
}
