import { Link } from "react-router-dom";
import Button from "../components/Button";
import InputField from "../components/InputField";

function SignupScreen() {
  return (
    <div className="container">
      <div className="mobile-screen register">
        <h1>
          Create your
          <br />
          PopX account
        </h1>
        <br />
        <br />

        <InputField label="Full Name" required placeholder="Marry Doe" />

        <InputField label="Phone number" required placeholder="Marry Doe" />

        <InputField label="Email address" required placeholder="Marry Doe" />

        <InputField label="Password" required placeholder="Marry Doe" />

        <InputField label="Company name" placeholder="Marry Doe" />

        <div className="radio-section">
          <p>
            Are you an Agency? <span className="required-star">*</span>
          </p>
          <label>
            <input type="radio" name="agency" defaultChecked />
            Yes
          </label>

          <label>
            <input type="radio" name="agency" />
            No
          </label>
        </div>

        <div className="register-btn">
          <Link to="/profile">
            <Button text="Create Account" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default SignupScreen;
