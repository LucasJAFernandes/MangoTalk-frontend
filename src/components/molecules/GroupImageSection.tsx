import { GroupImageUpload } from "@/components/atoms/GroupImageUpload";
import { GroupNameInput } from "@/components/atoms/GroupNameInput";

interface SelectedImage {
  file: File;
  preview: string;
}

interface GroupImageSectionProps {
  selectedImage: SelectedImage | null;
  groupName: string;
  onImageChange: (file: File) => void;
  onImageRemove: () => void;
  onGroupNameChange: (name: string) => void;
}

export function GroupImageSection({
  selectedImage,
  groupName,
  onImageChange,
  onImageRemove,
  onGroupNameChange,
}: GroupImageSectionProps) {
  return (
    <div className="flex items-center gap-4">
      <GroupImageUpload
        selectedImage={selectedImage}
        onImageChange={onImageChange}
        onImageRemove={onImageRemove}
      />
      <GroupNameInput value={groupName} onChange={onGroupNameChange} />
    </div>
  );
}
