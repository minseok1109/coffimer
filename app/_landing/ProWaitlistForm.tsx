'use client';

import { useId, useState, type FormEvent } from 'react';
import posthog from 'posthog-js';
import { LANDING_EVENT_PROPERTIES, LANDING_EVENTS } from './analytics';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FormStatus = { kind: 'idle' } | { kind: 'error'; message: string } | { kind: 'done' };

export function ProWaitlistForm() {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState<FormStatus>({ kind: 'idle' });
    const inputId = useId();
    const messageId = useId();

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const trimmed = email.trim();
        if (!EMAIL_PATTERN.test(trimmed)) {
            setStatus({ kind: 'error', message: '이메일 주소를 다시 확인해 주세요. 예: name@example.com' });
            return;
        }
        posthog.capture(LANDING_EVENTS.PRO_WAITLIST_SIGNUP, { [LANDING_EVENT_PROPERTIES.EMAIL]: trimmed });
        setStatus({ kind: 'done' });
    };

    if (status.kind === 'done') {
        return (
            <p role="status" className="mt-8 rounded-2xl bg-white/[0.08] px-5 py-4 text-[15px] leading-[1.6] text-crema">
                알림 신청을 받았어요. Pro가 출시되면 {email.trim()}로 알려드릴게요.
            </p>
        );
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="mt-8">
            <label htmlFor={inputId} className="text-[14px] font-medium text-crema">
                이메일
            </label>
            <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                <input
                    id={inputId}
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    aria-invalid={status.kind === 'error'}
                    aria-describedby={messageId}
                    className="h-12 w-full rounded-2xl bg-white/[0.08] sm:flex-1 px-4 text-[16px] text-crema ring-1 ring-white/20 placeholder:text-bean-soft/70 focus:outline-none focus:ring-2 focus:ring-crema"
                />
                <button
                    type="submit"
                    className="h-12 rounded-2xl bg-crema px-5 text-[15px] font-semibold text-roast transition-colors hover:bg-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crema"
                >
                    Pro 출시 알림 받기
                </button>
            </div>
            <p id={messageId} className={status.kind === 'error' ? 'mt-2 text-[14px] text-[#F2B8A0]' : 'mt-2 text-[13px] text-bean-soft'}>
                {status.kind === 'error' ? status.message : '출시 소식 외의 메일은 보내지 않아요.'}
            </p>
        </form>
    );
}
