import React from "react";
import { NavLink } from "react-router-dom";

function UserRegisteratioPage() {
	return (
		<div>
			UserRegisteratioPage
			<NavLink to={"/login"}>Login</NavLink>
		</div>
	);
}

export default UserRegisteratioPage;
