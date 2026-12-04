import { FormInput } from "@/components/atoms/FormInput";
import { FormFeedback } from "@/components/atoms/FormFeedback";

interface ProfileFormProps {
    name: string;
    username: string;
    error?: string;
    success?: boolean;
    onNameChange: (value: string) => void;
    onUsernameChange: (value: string) => void;
}

export const ProfileForm = ({
    name,
    username,
    error,
    success,
    onNameChange,
    onUsernameChange,
}: ProfileFormProps) => {
    return (
        <div className="space-y-5">
            <FormInput
                value={name}
                onChange={(event) => onNameChange(event.target.value)}
                placeholder="O teu nome"
            />

            <FormInput
                value={username}
                onChange={(event) => onUsernameChange(event.target.value)}
                placeholder="o_teu_username"
                prefix="@"
            />

            {error && (
                <FormFeedback message={error} type="error" />
            )}

            {success && (
                <FormFeedback message="Perfil atualizado com sucesso!" type="success" />
            )}
        </div>
    );
};