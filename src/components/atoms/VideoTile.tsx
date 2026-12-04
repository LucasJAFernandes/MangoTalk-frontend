"use client";
import { useEffect, useRef } from "react";
import { LocalParticipant, Participant, Track } from "livekit-client";

export function VideoTile({ participant }: { participant: Participant }) {
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const videoEl = videoRef.current;
        if (!videoEl) return;

        const publication = participant.getTrackPublication(Track.Source.Camera);
        const track = publication?.videoTrack;

        if (track) {
            track.attach(videoEl);
        }

        return () => {
            track?.detach(videoEl);
        };
    }, [participant, participant.isCameraEnabled]);

    const isLocal = participant instanceof LocalParticipant;

    return (
        <video
            ref={videoRef}
            autoPlay
            playsInline
            muted={isLocal}
            className="w-full h-full object-cover rounded-xl"
        />
    );
}