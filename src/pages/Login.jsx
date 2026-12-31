import "./Login.css";

function Login() {
    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                    <h1>Welcome</h1>
                    <p>Enter your phone number to access your account</p>
                </div>

                <form className="login-form">
                    <div className="form-group">
                        <label htmlFor="phoneNumber">
                            Phone Number 
                        </label>

                        <input 
                            type="tel"
                            id="phoneNumber"
                            placeholder="+254712345678"
                        />
                    </div>

                    <button type="submit" className="login-button">
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Login;