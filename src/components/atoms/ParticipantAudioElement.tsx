interface ParticipantAudioElementProps {
  autoPlay?: boolean;
}

export const ParticipantAudioElement = ({ autoPlay = true }: ParticipantAudioElementProps, ref: React.Ref<HTMLAudioElement>) => {
  return <audio ref={ref} autoPlay={autoPlay} />;
};

export default ParticipantAudioElement;
