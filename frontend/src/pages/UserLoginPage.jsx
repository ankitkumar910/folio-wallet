import React from "react";
import { NavLink } from "react-router-dom";

function UserLoginPage() {
	return (
		<>
			{" "}
			<div>UserLoginPage</div>
			<NavLink to={"/register"}>Register</NavLink>
		</>
	);
}

export default UserLoginPage;
