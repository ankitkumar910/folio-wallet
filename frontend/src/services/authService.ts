import axios from "axios";
import { API_BASE_URL } from "@/config/api";
import { RegisterRequest } from "@/types/request.types";
import { UserRegisterationResponse } from "@/types/response.types";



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
