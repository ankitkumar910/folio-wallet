import { API_BASE_URL } from "@/config/api";
import { placeholderUser } from "@/config/static.data";
import { AppUserDto } from "@/types/user.types";
import axios from "axios";


export async function loadUserProfile(): Promise<AppUserDto> {
	const getProfileEndpoint = "/user/me";

	try {
		const response = await axios.get<AppUserDto>(
			API_BASE_URL + getProfileEndpoint,
			{
				withCredentials: true,
			},
		);

		console.log(response)

		if (response.status == 200) return response.data;
	} catch (error) {
		console.log(error);
	}

	return placeholderUser;
}
