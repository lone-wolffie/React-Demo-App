import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
    const navigate = useNavigate();

    const [phoneNumber, setPhoneNumber] = useState("");
    const [successMessage, setSuccessMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    const handleLogin = (event) => {
        event.preventDefault(); // prevent browser from refreshing

        // clear success and error messages
        setSuccessMessage("");
        setErrorMessage("");

        if (!phoneNumber) {
            setErrorMessage("Please enter your phone number.");
            return;
        }

        // hardcoded number
        if (!phoneNumber.startsWith("+254")) {
            setErrorMessage("Phone number must start with +254.");
            return;
        }

        if (phoneNumber !== "+254712345678") {
            setErrorMessage("Invalid phone number.");
            return;
        }

        setErrorMessage("");
        setSuccessMessage("Logging in...");

        // navigate to home page
        setTimeout(() => {
            navigate("/main-page");
        }, 1500);
    }

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                    <h1>Welcome</h1>
                    <p>Enter your phone number to access your account</p>
                </div>

                <form className="login-form" onSubmit={handleLogin}>
                    <div className="form-group">
                        <label htmlFor="phoneNumber">
                            Phone Number
                        </label>

                        <input
                            type="tel"
                            id="phoneNumber"
                            placeholder="+254712345678"
                            value={phoneNumber}
                            onChange={(event) => setPhoneNumber(event.target.value)}
                        />
                        
                    </div>

                    <button type="submit" className="login-button">
                        Login
                    </button>

                    {successMessage && (
                        <p className="success-message">
                            {successMessage}
                        </p>
                    )}

                    {errorMessage && (
                        <p className="error-message">
                        {errorMessage}
                        </p>
                    )}
                </form>
            </div>
        </div>
    );
}

export default Login;
