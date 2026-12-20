import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";

import ProfilePage from "./pages/ProfilePage";
import UserRegisterationPage from "./pages/UserRegisterationPage";
import UserLoginPage from "./pages/UserLoginPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import Navbar from "./components/Navbar";
import DashboardLayout from "./components/dashboard/DashboardLayout";
import DashboardPage from "./pages/DashboardPage";
import TransactionsPage from "./pages/TransactionsPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import CardsPage from "./pages/CardsPage";



function App() {
	return (
		<BrowserRouter>

			<Routes>
				<Route path="/" element={<Navbar />} />
				<Route path="/register" element={<UserRegisterationPage />} />
				<Route path="/login" element={<UserLoginPage />} />
				<Route path="/forgot-password" element={<ForgotPasswordPage />} />
				<Route path="/you" element={<ProfilePage />} />
				<Route path="/dashboard" element={<DashboardLayout />}>
					<Route index element={<DashboardPage />} />
					<Route path="transactions" element={<TransactionsPage />} />
					<Route path="analytics" element={<AnalyticsPage />} />
					<Route path="cards" element={<CardsPage />} />
				</Route>
			</Routes>
		</BrowserRouter>
	);
}

export default App;
