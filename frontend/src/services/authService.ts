import axios from "axios";
import { API_BASE_URL } from "@/config/api";
import { RegisterRequest, UserLoginRequest } from "@/types/request.types";
import {
	UserLoginResponse,
	UserRegisterationResponse,
} from "@/types/response.types";

export async function registerUser(registerationFormData: RegisterRequest) {
	const registerEndPoint = "/user";

	try {
		console.log("requestBody:", registerationFormData);
		const response = await axios.post<UserRegisterationResponse>(
			API_BASE_URL + registerEndPoint,
			registerationFormData,
		);

		console.log(response);
		return true;
	} catch (error) {
		console.log(error);

		return false;
	}
}

export async function userLogin(loginFormData: UserLoginRequest) {
	const loginEndpint = "/auth/login";

	try {
		console.log("loginRequestBody: ", loginFormData);

		const response = await axios.post<UserLoginResponse>(
			API_BASE_URL + loginEndpint,
			loginFormData,
			{ withCredentials: true } // manages cookie
		);

		console.log("response", response);
		return response.data.JESSIONID;
	} catch (error) {
		console.log(error);
		return '';
	}
}
