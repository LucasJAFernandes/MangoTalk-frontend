import { useEffect, useRef } from "react";
import { RemoteParticipant, Track } from "livekit-client";

interface ParticipantAudioContainerProps {
  participant: RemoteParticipant;
}

export function ParticipantAudioContainer({
  participant,
}: ParticipantAudioContainerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const publication = participant.getTrackPublication(Track.Source.Microphone);
    if (publication?.track && audioRef.current) {
      publication.track.attach(audioRef.current);
    }
    return () => {
      publication?.track?.detach();
    };
  }, [participant]);

  return <audio ref={audioRef} autoPlay />;
}
