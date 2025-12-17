import React, { useState, useEffect } from "react";
import io from "socket.io-client";
import Input from "./Components/Input2";
import './App.scss';

const socket = io("http://localhost:3000");

export default function App() {
    const [messages, setMessages] = useState([]);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [users, setUsers] = useState([]);
    const [myNick, setMyNick] = useState("");

    useEffect(() => {
        const handleMsg = (d) => setMessages(m => [...m, d]);
        const handleUsr = (d) => setUsers(d);
        const handleLgn = () => setIsLoggedIn(true);

        socket.on('message', handleMsg);
        socket.on('users', handleUsr);
        socket.on('loggedIn', handleLgn);

        return () => {
            socket.off('message', handleMsg);
            socket.off('users', handleUsr);
            socket.off('loggedIn', handleLgn);
        };
    }, []);

    const login = (n) => {
        setMyNick(n);
        socket.emit('login', n);
    };

    const send = (msg) => {
        socket.emit('message', msg);
    };

    if (!isLoggedIn) {
        return (
            <div className="login-wrapper">
                <div className="login-box">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg" className="react-logo" alt="logo" />
                    <h1>Welcome to Chat</h1>
                    <Input send={login} isLogin={true} />
                </div>
            </div>
        );
    }

    return (
        <div className="chat-layout">
            <div className="main-chat">
                <div className="header">
                    <h2>Reactive Chat</h2>
                </div>
                <div className="messages-area">
                    {messages.map((m, i) => {
                        const isSystem = m.includes('joined') || m.includes('left');
                        const isMine = m.startsWith(`${myNick}:`);
                        return (
                            <div key={i} className={`msg-row ${isSystem ? 'sys' : isMine ? 'me' : 'other'}`}>
                                {!isSystem && <span className="name">{m.split(':')[0]}</span>}
                                <div className="bubble">
                                    {isSystem ? m : m.split(':').slice(1).join(':')}
                                </div>
                            </div>
                        );
                    })}
                </div>
                <div className="input-footer">
                    <Input send={send} isLogin={false} />
                </div>
            </div>
            <div className="sidebar">
                <h3>Active users</h3>
                {users.map((u, i) => (
                    <div key={i} className="user-item">
                        <span className="online-dot"></span>
                        {u}
                    </div>
                ))}
            </div>
        </div>
    );
}