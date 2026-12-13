# FolioWallet Backend API Reference

The FolioWallet backend is a Spring Boot REST API.

## Base URL

```text
http://localhost:8080/api/v1
```

The context path is configured in `src/main/resources/application.properties`:

```properties
server.servlet.context-path=/api/v1
```

All request and response bodies use `application/json`.

## Authentication

FolioWallet uses an HTTP session stored by Spring Security.

1. Register a user with `POST /users`.
2. Sign in with `POST /auth/login`.
3. Save the `JSESSIONID` session cookie returned by the server.
4. Send that cookie with requests to authenticated endpoints.
5. Use `POST /auth/logout` to end the session.

Example cookie:

```text
Cookie: JSESSIONID=<session-id>
```

The login response also contains a `JSESSIONID` field. The session cookie is the authoritative value to send in subsequent requests.

## Endpoints

### Register a user

```http
POST /users
```

This endpoint is public.

#### Request

```json
{
  "firstName": "John",
  "lastName": "Doe",
  "phone": "9876543210",
  "age": "21",
  "email": "john@example.com",
  "password": "StrongPass1!",
  "address": "House 12, Main Street",
  "country": "India"
}
```

| Field | Type | Required | Validation |
|---|---|---:|---|
| `firstName` | string | Yes | Must not be blank |
| `lastName` | string | No | - |
| `phone` | string | No | At least 9 characters; UI guidance is 10 digits |
| `age` | string | Yes | Must not be blank; parsed as an integer by the backend |
| `email` | string | Yes | Must not be blank and must be a valid email |
| `password` | string | Yes | 8-72 characters, with uppercase, lowercase, digit, and special character |
| `address` | string | No | - |
| `country` | string | Yes | Must not be blank |

#### Success response

Status: `201 Created`

```json
{
  "message": "User registered successfully.",
  "createdAt": "2026-12-13T18:22:45.864",
  "appUser": {
    "id": 1,
    "firstName": "John",
    "lastName": "Doe",
    "account": null,
    "phone": "9876543210",
    "age": 21,
    "email": "john@example.com",
    "hashedPassword": "$2a$...",
    "address": "House 12, Main Street",
    "country": "India",
    "userStatus": "EMAIL_VERIFICATION_PENDING",
    "role": "USER",
    "createdAt": "2026-12-13T18:22:45.864",
    "updatedAt": null
  }
}
```

> The API currently serializes `hashedPassword` and should not be trusted to expose password hashes to clients. Clients should treat registration responses as a server implementation detail.

#### Validation error

Status: `400 Bad Request`

```json
{
  "createdAt": "2026-12-13T18:22:45.864",
  "messages": [
    "Email is required.",
    "Password must be at least 8 characters long and contain an uppercase letter, a lowercase letter, a number, and a special character."
  ],
  "path": "/api/v1/users"
}
```

---

### Log in

```http
POST /auth/login
```

This endpoint is public.

#### Request

```json
{
  "email": "john@example.com",
  "password": "StrongPass1!"
}
```

| Field | Type | Required | Validation |
|---|---|---:|---|
| `email` | string | Yes | Must be a valid email |
| `password` | string | Yes | Must not be empty |

#### Success response

Status: `200 OK`

```json
{
  "JSESSIONID": "<session-id>",
  "createdAt": "2026-12-13T18:22:45.864"
}
```

The response sets the session cookie through Spring Security.

#### Validation error

Status: `400 Bad Request`

```json
{
  "createdAt": "2026-12-13T18:22:45.864",
  "messages": [
    "Enter a valid email.",
    "Password is required."
  ],
  "path": "/api/v1/auth/login"
}
```

Invalid credentials or an unknown email may be handled by Spring as an error response, but the application does not currently provide a dedicated JSON error format for these cases.

---

### Get the current user's profile

```http
GET /users/me
```

Authentication: required.

#### Example request

```http
GET /api/v1/users/me
Cookie: JSESSIONID=<session-id>
Accept: application/json
```

#### Success response

Status: `200 OK`

```json
{
  "id": 1,
  "firstName": "John",
  "lastName": "Doe",
  "account": null,
  "phone": "9876543210",
  "age": 21,
  "email": "john@example.com",
  "hashedPassword": "$2a$...",
  "address": "House 12, Main Street",
  "country": "India",
  "userStatus": "EMAIL_VERIFICATION_PENDING",
  "role": "USER",
  "createdAt": "2026-12-13T18:22:45.864",
  "updatedAt": null
}
```

Unauthenticated requests are denied by Spring Security.

---

### Log out

```http
POST /auth/logout
```

Authentication: required.

#### Example request

```http
POST /api/v1/auth/logout
Cookie: JSESSIONID=<session-id>
```

#### Success response

Status: `204 No Content`

No response body is returned.

If no authenticated session is present, the logout operation may fail and currently does not use the standard validation error format.

## Enum values

### `Role`

- `USER`
- `ADMIN`

Inspect `src/main/java/com/ankitkumar/foliowallet/enums/Role.java` for the complete source-defined enum.

### `UserStatus`

- `EMAIL_VERIFICATION_PENDING`

Inspect `src/main/java/com/ankitkumar/foliowallet/enums/UserStatus.java` for the complete source-defined enum.

## Error handling

The global exception handler formats Spring validation errors as:

```json
{
  "createdAt": "2026-12-13T18:22:45.864",
  "messages": ["One or more validation messages."],
  "path": "/api/v1/request/path"
}
```

Spring Security authentication failures may use Spring's default response behavior. Other application exceptions are not yet mapped to a consistent API error schema.

## Running locally

```powershell
cd backend
.\mvnw spring-boot:run
```

The backend expects MySQL at:

```text
localhost:3306/felliodb
```

Database credentials and the server settings are configured in `src/main/resources/application.properties`.
