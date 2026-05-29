function ProfileCard({ name, role, text }) {
    return (
        <div className="profile-card">
            <h2>{name}</h2>
            <p>{role}</p>
            <span>{text}</span>
        </div>
    );
}

export default ProfileCard;