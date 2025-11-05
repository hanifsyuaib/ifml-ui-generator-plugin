import ForgotPasswordPage from "./containers/ForgotPasswordPage";
import LandingPage from "./containers/LandingPage";
import LoginPage from "./containers/LoginPage";
import RegisterPage from "./containers/RegisterPage";
import UnauthorizedPage from "./containers/UnauthorizedPage";

const commonRoutes = [
  {
    path: "/",
    element: <LandingPage />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/register",
    element: <RegisterPage />,
  },
  {
    path: "/forgot-password",
    element: <ForgotPasswordPage />,
  },
  {
    path: "/unauthorized",
    element: <UnauthorizedPage />,
  },
];

export default commonRoutes;
