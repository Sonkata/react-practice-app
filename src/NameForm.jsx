function NameForm({
    username,
    formMessage,
    onUsernameChange,
    onSubmit
}) {
    return (
        <form className="name-box" onSubmit={onSubmit}>
            <input
                type="text"
                placeholder="Enter your name"
                value={username}
                onChange={onUsernameChange}
            />

            <button type="submit">
                Submit Name
            </button>

            <p>Hello, {username}</p>

            {formMessage !== "" && (
                <p className="form-message">{formMessage}</p>
            )}
        </form>
    );
}

export default NameForm;