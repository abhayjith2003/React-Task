import React, { useState } from "react";
import './App.css';

function Counter({ navigateTo }) {
    const [count, setCount] = useState(0);

    return (
        <div className="calc-page-bg">
            <div className="new-simple-calc-card">
                <h2 className="calc-title">Counter Task</h2>
                
                <div className="calc-result" style={{ margin: '20px 0', fontSize: '2em', textAlign: 'center' }}>
                    {count}
                </div>
                
                <div className="calc-operators-row" style={{ justifyContent: 'center', marginBottom: '10px' }}>
                    <button 
                        className="calc-op-btn" 
                        style={{ padding: '10px 20px', width: 'auto' }}
                        onClick={() => setCount(count + 1)}
                    >
                        Increment
                    </button>
                    {/* Optional: Add a decrement or reset button if desired later */}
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

export default Counter;
