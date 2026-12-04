interface FormFeedbackProps {
    message: string;
    type: "error" | "success";
}

export const FormFeedback = ({ message, type }: FormFeedbackProps) => {
    if (!message) return null;

    const colors = {
        error: "text-red-500",
        success: "text-green-500",
    };

    return (
        <p className={`text-xs text-center ${colors[type]}`}>
            {message}
        </p>
    );
};