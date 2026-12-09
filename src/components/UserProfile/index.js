import './index.css'

const UserProfile = props => {
  const {userpro} = props
  const {name, profileImageUrl, shortBio} = userpro

  return (
    <div className="profile-logo">
      <div>
        <div>
          <img className="user-img-pro" src={profileImageUrl} alt="Profile" />
        </div>
        <h1 className="user-name-heading">{name}</h1>
        <p className="user-self-description">{shortBio}</p>
      </div>
    </div>
  )
}

export default UserProfile
