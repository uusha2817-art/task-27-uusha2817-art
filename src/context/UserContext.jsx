import React, { createContext } from "react";

export const UserContext = createContext();

function UserProvider({ children }) {
  const user = {
    name: "Arun",
    email: "arun@gmail.com",
  };

  return (
    <UserContext.Provider value={user}>
      {children}
    </UserContext.Provider>
  );
}

export default UserProvider;