import { User } from "./user.types";

export type UserRegisterationResponse = {
	message: string;
	createdAt: Date;
	user: User;
};
