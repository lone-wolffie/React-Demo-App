import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login.jsx";
import MainPage from "./pages/MainPage.jsx";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/main-page" element={<MainPage />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;