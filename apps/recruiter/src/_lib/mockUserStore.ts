// This is a mock user store for demonstration purposes only.
export interface MockUser {
    id: string;
    email: string;
    password: string;
}

const users: MockUser[] = [];

export function findUserByEmail(email: string): MockUser | undefined {
    return users.find((u) => u.email === email);
}

export function createUser(email: string, password: string): MockUser {
    const user: MockUser = {
        id: crypto.randomUUID(),
        email,
        password, // plain text for now; replace with hashed when backend ready
    };
    users.push(user);

    return user;
}

export function validateUser(email: string, password: string): MockUser | null {
    const user = findUserByEmail(email);
    if (user && user.password === password) return user;

    return null;
}
