import { BrowserRouter, Link, Route, Router, Routes } from "react-router-dom";
import "./App.css";
import LandingPage from "./pages/LandingPage";
import UserRegisteratioPage from "./pages/UserRegisteratioPage";
import UserLoginPage from "./pages/UserLoginPage";
import Navbar from "./components/Navbar";

function App() {
	return (
		
			<BrowserRouter>
				<Routes>
					<Route path="/" element={<Navbar />} />
					<Route path="/register" element={<UserRegisteratioPage />} />
					<Route path="/login" element={<UserLoginPage />} />
				</Routes>
			</BrowserRouter>
		
	);
}

export default App;
