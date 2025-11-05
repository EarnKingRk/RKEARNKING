import type { User } from '../types.ts';

const USERS_DB_KEY = 'rkearnking_users_db';
const CURRENT_USER_KEY = 'rkearnking_current_user';

// Helper to get users from localStorage
const getUsers = (): User[] => {
  const usersJson = localStorage.getItem(USERS_DB_KEY);
  return usersJson ? JSON.parse(usersJson) : [];
};

// Helper to save users to localStorage
const saveUsers = (users: User[]) => {
  localStorage.setItem(USERS_DB_KEY, JSON.stringify(users));
};

// Helper to generate a unique referral code
const generateReferCode = (name: string): string => {
    const namePart = name.replace(/[^a-zA-Z]/g, '').substring(0, 4).toUpperCase();
    const randomNumbers = Math.floor(1000 + Math.random() * 9000).toString();
    return `${namePart.padEnd(4, 'X')}${randomNumbers}`;
};

// Mimics FirebaseAuth.instance.createUserWithEmailAndPassword
export const signUp = async (details: { name: string; email: string; phone: string; password: string, referredBy?: string }): Promise<User> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => { // Simulate network delay
      const users = getUsers();
      const existingUser = users.find(user => user.email.toLowerCase() === details.email.toLowerCase());

      if (existingUser) {
        reject(new Error("This email is already registered."));
        return;
      }

      if (details.password.length < 6) {
          reject(new Error("Password must be at least 6 characters."));
          return;
      }

      const newUser: User = {
        uid: `user_${Date.now()}`,
        name: details.name,
        email: details.email,
        phone: details.phone,
        referCode: generateReferCode(details.name),
        referredBy: details.referredBy || undefined,
        coins: 250, // Signup bonus
        totalEarned: 0, // Starts at 0
        joinedAt: new Date().toISOString(),
        deviceId: `dev_${Math.random().toString(36).substring(2, 10)}`
      };

      // We don't store the password in this simulation
      const userToStore = { ...newUser }; 
      
      const updatedUsers = [...users, userToStore];
      saveUsers(updatedUsers);
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userToStore));

      resolve(newUser);
    }, 1500);
  });
};

// Mimics FirebaseAuth.instance.signInWithEmailAndPassword
export const signIn = async (email: string, password: string):Promise<User> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => { // Simulate network delay
            const users = getUsers();
            const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

            // In a real app, you'd check a hashed password. Here we just check if the user exists.
            if (user) {
                localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
                resolve(user);
            } else {
                reject(new Error("Invalid email or password."));
            }
        }, 1500);
    });
};

// Mimics FirebaseAuth.instance.signOut
export const signOut = () => {
    localStorage.removeItem(CURRENT_USER_KEY);
    // In a real app with more complex local storage, you'd use SharedPreferences.clear() equivalent
    // For this app, just clearing the current user is sufficient.
};

// Mimics FirebaseAuth.instance.currentUser
export const getCurrentUser = (): User | null => {
    const userJson = localStorage.getItem(CURRENT_USER_KEY);
    return userJson ? JSON.parse(userJson) : null;
};