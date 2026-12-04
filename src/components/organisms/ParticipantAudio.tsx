import { RemoteParticipant } from "livekit-client";
import { ParticipantAudioContainer } from "@/components/organisms/ParticipantAudioContainer";

export function ParticipantAudio({ participant }: { participant: RemoteParticipant }) {
    return <ParticipantAudioContainer participant={participant} />;
}