import { Navigate } from "react-router-dom";

interface Props {
  children: React.ReactNode;
  user: any;
}

export default function ProtectedRoute({ children, user }: Props) {
  if (!user) return <Navigate to="/" />;
  return children;
}
