import React from "react";

function Home({ navigateTo }) {
    return (
        <div className="page-container">
            <h1 className="name-header">abhayjith chandran g k</h1>
            <h1 className="name-header">React Projects</h1>
            <div className="content-card">
                <button
                    className="primary-button"
                    onClick={() => navigateTo('counter')}
                >
                    Counter
                </button>
                <div style={{ marginTop: '1rem' }}>
                    <button
                        className="secondary-button"
                        onClick={() => navigateTo('calculator')}
                    >
                        Calculator
                    </button>
                </div>
                <div style={{ marginTop: '1rem' }}>
                    <button
                        className="secondary-button"
                        onClick={() => navigateTo('countdown')}
                    >
                        Countdown
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Home;
