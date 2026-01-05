import { jwtDecode, JwtPayload } from "jwt-decode";

interface DecodedToken {
  exp: number;
  role: string;
  roles: string[];
}


export const getToken = (): string | null => {
  return localStorage.getItem("token");
};

export const isAuthenticated = (): boolean => {
  const token = getToken();
    if (!token) return false;
  try {
    const decoded = jwtDecode<DecodedToken>(token);
    return decoded.exp * 1000 > Date.now();
  } catch (error) {
    console.error("Error checking authentication:", error);
    return false;
  }
};



export const isTokenExpired = (token: string): boolean => {
  try {
    const decoded = jwtDecode<DecodedToken>(token);
    const currentTime = Math.floor(Date.now() / 1000);
    return decoded.exp < currentTime;
  } catch (error) {
    console.error("Error decoding token:", error);
    return true;
  }
};

export const isUserAuthorized = (requiredRoles: string[]): boolean => {
  const token = localStorage.getItem("token");
  if (!token) return false;

  const userRoles = getUserRoles();
  return userRoles.some(role => requiredRoles.includes(role));
};

// export const getUserRoles = (): string[] => {
//   const token = getToken();
//   if (!token) return [];

//   try {
//     const decoded = jwtDecode<DecodedToken>(token);

//     if (Array.isArray(decoded.roles)) {
//       return decoded.roles.map(r => r.toLowerCase());
//     }

//     if (typeof decoded.role === "string") {
//       return [decoded.role.toLowerCase()];
//     }

//     return [];
//   } catch (error) {
//     console.error("Error decoding token:", error);
//     return [];
//   }
// };

export const getUserRoles = (): string[] => {
  const token = getToken();
  if (!token) return [];

  try {
    const decoded = jwtDecode<any>(token);

    const roleClaim =
      decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];

    if (!roleClaim) return [];

    return Array.isArray(roleClaim) ? roleClaim : [roleClaim];
  } catch (error) {
    console.error("Error decoding token:", error);
    return [];
  }
};


// export const getUserRoles = (): string[] => {
//     const token = getToken();
//     if (!token) return [];
//   try {

//     const decoded = jwtDecode<DecodedToken>(token);

//     if (decoded.roles) return decoded.roles;
//     if(decoded.role) return [decoded.role];
//     return decoded.role ? JSON.parse(decoded.role) : [];
//   } catch (error) {
//     console.error("Error decoding token:", error);
//     return [];
//   }
// };


export const getTokenExpiration = (token: string): Date | null => {
  try {
    const decoded = jwtDecode<DecodedToken>(token); 
    return new Date(decoded.exp * 1000);
  } catch (error) {
    console.error("Error decoding token:", error);
    return null;
  }
};