import styles from "./TypingIndicator.module.css";

interface TypingIndicatorProps {
    label: string;
}

export default function TypingIndicator({
    label,
}: TypingIndicatorProps) {
    return (
        <div
            className={styles.container}
            role="status"
        >
            <div
                className={styles.dots}
                aria-hidden="true"
            >
                <span />
                <span />
                <span />
            </div>

            <span className={styles.label}>
                {label} is typing...
            </span>
        </div>
    );
}