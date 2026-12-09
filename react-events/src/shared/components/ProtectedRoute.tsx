import { type PropsWithChildren } from "react";
import { Navigate } from "react-router";

const ProtectedRoute = (props: PropsWithChildren) => {
  const isPending = false;
  const isError = false;
  const user = null;

  if (isPending) {
    return <p>Laden....</p>;
  }

  if (isError || !user) {
    return <Navigate to="/login" replace={true} />;
  }

  return props.children;
};

export default ProtectedRoute;
