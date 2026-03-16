import React, { useState, useEffect } from "react";
import './App.css';

function Countdown({ navigateTo }) {
    const [timeLeft, setTimeLeft] = useState(10);
    const [isActive, setIsActive] = useState(false);

    useEffect(() => {
        let interval = null;
        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft(time => time - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsActive(false);
            clearInterval(interval);
        }
        return () => clearInterval(interval);
    }, [isActive, timeLeft]);

    const handleStart = () => {
        setIsActive(true);
    };

    const handleReset = () => {
        setIsActive(false);
        setTimeLeft(10);
    };

    return (
        <div className="calc-page-bg">
            <div className="new-simple-calc-card">
                <h2 className="calc-title">10s Countdown</h2>
                
                <div className="calc-result" style={{ margin: '20px 0', fontSize: '2em', textAlign: 'center' }}>
                    {timeLeft}s
                </div>
                
                <div className="calc-operators-row" style={{ justifyContent: 'center', gap: '15px', marginBottom: '10px' }}>
                    <button 
                        className="calc-op-btn" 
                        style={{ padding: '10px 20px', width: 'auto' }}
                        onClick={handleStart}
                        disabled={isActive || timeLeft === 0}
                    >
                        Start
                    </button>
                    <button 
                        className="calc-op-btn" 
                        style={{ padding: '10px 20px', width: 'auto' }}
                        onClick={handleReset}
                    >
                        Reset
                    </button>
                </div>
                
                <button 
                    className="back-btn" 
                    onClick={() => navigateTo('home')}
                    style={{marginTop: '30px', fontSize: '14px', padding: '5px 10px'}}
                >
                    Back to Home
                </button>
            </div>
        </div>
    );
}

export default Countdown;
