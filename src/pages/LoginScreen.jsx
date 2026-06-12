import Button from "../components/Button";
import InputField from "../components/InputField";

function LoginScreen() {
  return (
    <div className="container">
      <div className="mobile-screen login">

        <h1>
          Signin to your
          <br />
          PopX account
        </h1>

        <p className="description">
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit,
        </p>

        <InputField
          label="Email Address"
          placeholder="Enter email address"
        />

        <InputField
          label="Password"
          type="password"
          placeholder="Enter password"
        />

        <Button className="login-btn" disabled={true} text="Login"/>
        
      </div>
    </div>
  );
}

export default LoginScreen;