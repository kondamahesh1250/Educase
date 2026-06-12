import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

function LandingScreen() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="mobile-screen welcome">

        <div className="bottom-content">
          <h1>Welcome to PopX</h1>

          <p>
            Lorem ipsum dolor sit amet,
            consectetur adipiscing elit,
          </p>

          <Button
            text="Create Account"
            onClick={() =>
              navigate("/register")
            }
          />

          <Button
            text="Already Registered? Login"
            type="secondary"
            onClick={() =>
              navigate("/login")
            }
          />
        </div>
      </div>
    </div>
  );
}

export default LandingScreen;