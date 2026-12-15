export type UserStatus = "ACTIVE" | "INACTIVE" | "SUSPENDED";
export type Role = "USER" | "ADMIN";

export type User = {
	id: number;

	firstName: string;
	lastName: string | null;

	account: null;

	phone: string | null;
	age: number;

	email: string;
	hashedPassword: string | null;
	address: string | null;

	country: string | null;

	userStatus: UserStatus;
	role: Role;

	createdAt: string;
	updatedAt: string | null;
};
