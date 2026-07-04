import * as SecureStore from "expo-secure-store";

export const SESSION_KEY = "stockshift_mobile_session";
const PROFILE_KEY = "stockshift_mobile_profile";

export type MobileRole = "sales_rep" | "admin";

export interface MobileProfile {
  token: string;
  role: MobileRole;
  tenant: {
    id: string;
    name: string;
    slug: string;
  };
  user: {
    id: string;
    name: string;
    email: string;
  };
  rep?: {
    id: string;
    code: string;
    territory: string;
  };
}

export const getToken = () => SecureStore.getItem(SESSION_KEY);

export const setToken = (value: string) =>
  SecureStore.setItem(SESSION_KEY, value);

export const deleteToken = () => SecureStore.deleteItemAsync(SESSION_KEY);

export const getSessionProfile = (): MobileProfile | null => {
  const value = SecureStore.getItem(PROFILE_KEY);
  if (!value) return null;

  try {
    return JSON.parse(value) as MobileProfile;
  } catch {
    void deleteSessionProfile();
    return null;
  }
};

export const setSessionProfile = (profile: MobileProfile) =>
  SecureStore.setItem(PROFILE_KEY, JSON.stringify(profile));

export const deleteSessionProfile = () =>
  SecureStore.deleteItemAsync(PROFILE_KEY);

export const clearSession = async () => {
  await Promise.all([deleteToken(), deleteSessionProfile()]);
};

export const createMockProfile = (role: MobileRole): MobileProfile => ({
  token: `mock-${role}-session`,
  role,
  tenant: {
    id: "business_morning_feed",
    name: "Morning Feed Depot",
    slug: "morning-feed",
  },
  user: {
    id: role === "admin" ? "admin_demo" : "rep_demo",
    name: role === "admin" ? "Amina Admin" : "Yusuf Sales",
    email: role === "admin" ? "admin@stockshift.test" : "rep@stockshift.test",
  },
  rep:
    role === "sales_rep"
      ? {
          code: "REP-014",
          id: "rep_demo",
          territory: "North route",
        }
      : undefined,
});
