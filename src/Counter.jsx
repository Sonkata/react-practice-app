function Counter({ count, onIncrease, onReset }) {
    return (
        <div className="counter-box">
            <h2>Count: {count}</h2>

            {count === 0 ? (
                <p>Counter is zero. Click the button to start.</p>
            ) : (
                <p>Counter started. Keep clicking.</p>
            )}

            {count >= 5 && (
                <p className="warning-text">You clicked 5 or more times.</p>
            )}

            <button onClick={onIncrease}>
                Click me
            </button>

            <button onClick={onReset}>
                Reset
            </button>
        </div>
    );
}

export default Counter;