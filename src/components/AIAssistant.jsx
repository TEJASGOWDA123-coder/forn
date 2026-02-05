import React, { useState, useRef, useEffect } from "react";
import { FaRobot, FaPaperPlane, FaMinus } from "react-icons/fa";
import "../styles/ai-assistant.css";

const AIAssistant = ({ wallets, transactions }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: "assistant", content: "Hello! I am your VaultCore AI Assistant. I have access to your account data. How can I help you today?" }
    ]);
    const [inputValue, setInputValue] = useState("");
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = () => {
        if (!inputValue.trim()) return;

        const userMessage = { role: "user", content: inputValue };
        setMessages(prev => [...prev, userMessage]);
        setInputValue("");

        // AI Logic with Context Awareness
        setTimeout(() => {
            let responseContent = "I'm still learning, but I can help you check your balances or explain conversion rates if you'd like!";
            const lowerInput = inputValue.toLowerCase();

            if (lowerInput.includes("afford") || lowerInput.includes("buy") || lowerInput.includes("can i")) {
                // Extract amount if possible
                const amountMatch = lowerInput.match(/\d+/);
                if (amountMatch) {
                    const requestedAmount = parseInt(amountMatch[0]);
                    const usdBalance = wallets?.USD || 0;
                    const xofBalance = wallets?.XOF || 0;

                    if (usdBalance >= requestedAmount) {
                        responseContent = `Yes, you can afford that! You have ${usdBalance.toLocaleString('en-US', { style: 'currency', currency: 'USD' })} in your USD wallet. You also have ${xofBalance.toLocaleString()} XOF as backup.`;
                    } else {
                        responseContent = `Unfortunately, your USD balance (${usdBalance.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}) is not enough for that. You might need to add funds or convert some XOF.`;
                    }
                } else {
                    responseContent = "I can help you see if you can afford something! Just tell me the amount, like 'Can I afford a $500 laptop?'.";
                }
            } else if (lowerInput.includes("balance") || lowerInput.includes("how much")) {
                const usd = wallets?.USD?.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
                const xof = wallets?.XOF?.toLocaleString();
                responseContent = `Your current balances are ${usd} (USD) and ${xof} (XOF).`;
            } else if (lowerInput.includes("transaction") || lowerInput.includes("history") || lowerInput.includes("spend")) {
                const lastTrans = transactions && transactions.length > 0 ? transactions[0] : null;
                if (lastTrans) {
                    responseContent = `Your last transaction was a ${lastTrans.type} of ${lastTrans.amount.toLocaleString()} ${lastTrans.currency} which is currently ${lastTrans.status}.`;
                } else {
                    responseContent = "I don't see any recent transactions in your history.";
                }
            } else if (lowerInput.includes("convert") || lowerInput.includes("exchange")) {
                responseContent = "To convert funds, go to the 'Convert Funds' page. You can swap between USD and XOF instantly at current market rates.";
            }

            setMessages(prev => [...prev, { role: "assistant", content: responseContent }]);
        }, 1000);
    };

    return (
        <div className={`ai-assistant-wrapper ${isOpen ? "open" : ""}`}>
            {/* Floating Action Button */}
            {!isOpen && (
                <button className="ai-fab" onClick={() => setIsOpen(true)}>
                    <FaRobot size={24} />
                    <span className="ai-badge">AI</span>
                </button>
            )}

            {/* Chat Window */}
            {isOpen && (
                <div className="ai-chat-window">
                    <div className="ai-chat-header">
                        <div className="ai-header-info">
                            <FaRobot className="ai-header-icon" />
                            <div>
                                <h4>VaultCore AI</h4>
                                <span>Online</span>
                            </div>
                        </div>
                        <div className="ai-header-actions">
                            <button onClick={() => setIsOpen(false)} title="Minimize">
                                <FaMinus />
                            </button>
                        </div>
                    </div>

                    <div className="ai-chat-messages">
                        {messages.map((msg, index) => (
                            <div key={index} className={`ai-message ${msg.role}`}>
                                <div className="ai-message-bubble">
                                    {msg.content}
                                </div>
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    <div className="ai-chat-input">
                        <input
                            type="text"
                            placeholder="Type a message..."
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyPress={(e) => e.key === "Enter" && handleSend()}
                        />
                        <button onClick={handleSend}>
                            <FaPaperPlane />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AIAssistant;
