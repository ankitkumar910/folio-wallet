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

export type UserProfileStatus =
	| "ACTIVE"
	| "INACTIVE"
	| "SUSPENDED"
	| "BLOCKED"
	| "EMAIL_VERIFICATION_PENDING";

export type AppUserDto = {
	firstName: string;
	lastName: string;
	accountNumber: string;
	address: string;
	phone: string;
	age: number;
	email: string;
	country: string;
	userStatus: UserProfileStatus;
	role: string;
	createdAt: string;
	updatedAt: string | null;
};
