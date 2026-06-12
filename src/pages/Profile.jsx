import icon from "../assets/cam.svg";
import profile from "../assets/profile.png";

function Profile() {
  return (
    <div className="container">
      <div className="mobile-screen">

        <div className="header">
          <h3>Account Settings</h3>
        </div>

        <div className="profile-section">

          <div className="profile-top">
            <div className="avatar-wrapper">

              <img
                src={profile}
                alt="profile"
                className="avatar"
              />

              <span className="camera-icon">
                <img src={icon} alt="" />
              </span>
            </div>

            <div>
              <h4>Marry Doe</h4>
              <p>Marry@gmail.com</p>
            </div>
          </div>

          <p className="bio">
            Lorem Ipsum Dolor Sit Amet,
            Consetetur Sadipscing Elitr,
            Sed Diam Nonumy Eirmod Tempor
            Invidunt Ut Labore Et Dolore
            Magna Aliquyam Erat, Sed Diam
          </p>
        </div>
      </div>
    </div>
  );
}

export default Profile;