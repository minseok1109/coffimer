const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
const DIGIT_PATTERN = /[0-9]/;

interface RollingDigitsProps {
    value: string;
    className?: string;
    separatorClassName?: string;
}

export function RollingDigits({ value, className, separatorClassName }: RollingDigitsProps) {
    return (
        <span className={className} aria-hidden="true">
            {value.split('').map((character, index) => {
                if (!DIGIT_PATTERN.test(character)) {
                    return (
                        <span key={index} className={separatorClassName}>
                            {character}
                        </span>
                    );
                }
                const digit = Number(character);
                return (
                    <span key={index} className="digit-window">
                        <span
                            className="digit-strip"
                            style={{ transform: `translateY(-${digit * 10}%)` }}
                        >
                            {DIGITS.map((d) => (
                                <span key={d}>{d}</span>
                            ))}
                        </span>
                    </span>
                );
            })}
        </span>
    );
}

export function formatClock(totalSeconds: number) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function formatShortClock(totalSeconds: number) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${String(seconds).padStart(2, '0')}`;
}
