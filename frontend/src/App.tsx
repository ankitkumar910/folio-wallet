import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";

import ProfilePage from "./pages/ProfilePage";
import UserRegisterationPage from "./pages/UserRegisterationPage";
import UserLoginPage from "./pages/UserLoginPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import Navbar from "./components/Navbar";



function App() {
	return (
		<BrowserRouter>
			
			<Routes>
				<Route path="/" element={<Navbar />} />
				<Route path="/register" element={<UserRegisterationPage />} />
				<Route path="/login" element={<UserLoginPage />} />
				<Route path="/forgot-password" element={<ForgotPasswordPage />} />
				<Route path="/you" element={<ProfilePage />} />
			</Routes>
		</BrowserRouter>
	);
}

export default App;
