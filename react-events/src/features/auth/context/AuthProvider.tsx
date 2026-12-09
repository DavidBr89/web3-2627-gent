import { type PropsWithChildren } from "react";
import { AuthContext } from "./AuthContext";

const AuthProvider = (props: PropsWithChildren) => {
  return (
    <AuthContext.Provider value={{}}>{props.children}</AuthContext.Provider>
  );
};

export default AuthProvider;
