import ProfileCard from "./ProfileCard";

function ProfileList({ profiles }) {
    return (
        <div className="profile-list">
            {profiles.map((profile) => (
                <ProfileCard
                    key={profile.id}
                    name={profile.name}
                    role={profile.role}
                    text={profile.text}
                />
            ))}
        </div>
    );
}

export default ProfileList;