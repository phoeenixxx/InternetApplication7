import React, { useState, useEffect, useRef } from "react";
import EmojiPicker from 'emoji-picker-react';

export default function Input({ send, isLogin }) {
    const [text, setText] = useState('');
    const [showEmoji, setShowEmoji] = useState(false);
    const pickerRef = useRef(null);

    useEffect(() => {
        function handleClickOutside(event) {
            if (pickerRef.current && !pickerRef.current.contains(event.target)) {
                setShowEmoji(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim()) {
            send(text);
            setText('');
            setShowEmoji(false);
        }
    };

    return (
        <div className="input-wrapper" ref={pickerRef}>
            {!isLogin && showEmoji && (
                <div className="emoji-container">
                    <EmojiPicker onEmojiClick={(e) => setText(t => t + e.emoji)} />
                </div>
            )}
            
            <form onSubmit={handleSubmit} className="input-form">
                {!isLogin && (
                    <button 
                        type="button" 
                        className="emoji-trigger"
                        onClick={() => setShowEmoji(!showEmoji)}
                    >
                        😊
                    </button>
                )}
                
                <input 
                    type="text" 
                    value={text} 
                    onChange={(e) => setText(e.target.value)} 
                    placeholder={isLogin ? "Enter nickname..." : "Aa"} 
                />
                
                <input 
                    type="submit" 
                    value={isLogin ? 'Join' : 'Send'} 
                    className="submit-btn"
                />
            </form>
        </div>
    );
}