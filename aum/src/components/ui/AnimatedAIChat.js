import React, { useEffect, useRef, useCallback, useState } from "react";

// Custom hook for auto-resizing textarea
function useAutoResizeTextarea({ minHeight, maxHeight }) {
    const textareaRef = useRef(null);

    const adjustHeight = useCallback(
        (reset = false) => {
            const textarea = textareaRef.current;
            if (!textarea) return;

            if (reset) {
                textarea.style.height = `${minHeight}px`;
                return;
            }

            textarea.style.height = `${minHeight}px`;
            const newHeight = Math.max(
                minHeight,
                Math.min(
                    textarea.scrollHeight,
                    maxHeight ?? Number.POSITIVE_INFINITY
                )
            );

            textarea.style.height = `${newHeight}px`;
        },
        [minHeight, maxHeight]
    );

    useEffect(() => {
        const textarea = textareaRef.current;
        if (textarea) {
            textarea.style.height = `${minHeight}px`;
        }
    }, [minHeight]);

    useEffect(() => {
        const handleResize = () => adjustHeight();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [adjustHeight]);

    return { textareaRef, adjustHeight };
}

export function AnimatedAIChat({ 
    value = "", 
    onChange, 
    onKeyPress, 
    onSubmit, 
    disabled = false,
    placeholder = "Ask me anything about AUM...",
    className = "",
    style = {}
}) {
    const [inputValue, setInputValue] = useState(value);
    const [isTyping, setIsTyping] = useState(false);
    const [inputFocused, setInputFocused] = useState(false);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    
    const { textareaRef, adjustHeight } = useAutoResizeTextarea({
        minHeight: 60,
        maxHeight: 200,
    });

    // Update internal state when value prop changes
    useEffect(() => {
        setInputValue(value);
    }, [value]);

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            if (inputValue.trim() && !isTyping) {
                if (onSubmit) {
                    onSubmit(e);
                }
            }
        }
        
        if (onKeyPress) {
            onKeyPress(e);
        }
    };

    const handleChange = (e) => {
        const newValue = e.target.value;
        setInputValue(newValue);
        adjustHeight();
        
        if (onChange) {
            onChange(e);
        }
    };

    const handleSendMessage = () => {
        if (inputValue.trim() && !isTyping) {
            if (onSubmit) {
                onSubmit(new Event('submit'));
            }
        }
    };

    return (
        <div className="min-h-screen flex flex-col w-full items-center justify-center bg-transparent text-white p-6 relative overflow-hidden" style={style}>
            
            <div className="w-full max-w-4xl mx-auto relative">
                <div className="relative z-10">

                    <div className="relative backdrop-blur-2xl bg-white/[0.02] rounded-2xl border border-white/[0.05] shadow-2xl">
                        <div className="p-4">
                            <textarea
                                ref={textareaRef}
                                value={inputValue}
                                onChange={handleChange}
                                onKeyDown={handleKeyDown}
                                onFocus={() => setInputFocused(true)}
                                onBlur={() => setInputFocused(false)}
                                placeholder={placeholder}
                                disabled={disabled}
                                className="w-full px-4 py-3 resize-none bg-transparent border-none text-white/90 text-sm focus:outline-none placeholder:text-white/20 min-h-[60px]"
                                style={{
                                    overflow: "hidden",
                                }}
                            />
                        </div>

                        <div className="p-4 flex items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <button
                                    type="button"
                                    className="p-2 text-white/40 hover:text-white/90 rounded-lg transition-colors relative group"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                                    </svg>
                                </button>
                            </div>
                            
                            <button
                                type="button"
                                onClick={handleSendMessage}
                                disabled={isTyping || !inputValue.trim() || disabled}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                                    inputValue.trim() && !disabled
                                        ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20"
                                        : "bg-white/[0.05] text-white/40"
                                }`}
                            >
                                {isTyping ? (
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                ) : (
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                    </svg>
                                )}
                                <span>Send</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {isTyping && (
                <div className="fixed bottom-8 mx-auto transform -translate-x-1/2 backdrop-blur-2xl bg-white/[0.02] rounded-full px-4 py-2 shadow-lg border border-white/[0.05]">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-7 rounded-full bg-white/[0.05] flex items-center justify-center text-center">
                            <span className="text-xs font-medium text-white/90 mb-0.5">AUM</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-white/70">
                            <span>Thinking</span>
                            <TypingDots />
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}

function TypingDots() {
    return (
        <div className="flex items-center ml-1">
            {[1, 2, 3].map((dot) => (
                <div
                    key={dot}
                    className="w-1.5 h-1.5 bg-white/90 rounded-full mx-0.5 animate-pulse"
                    style={{
                        animationDelay: `${dot * 0.15}s`,
                        animationDuration: '1.2s'
                    }}
                />
            ))}
        </div>
    );
}

export default AnimatedAIChat;
