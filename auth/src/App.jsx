import { ChakraProvider } from "@chakra-ui/react"
import Dashboard from "./pages/Dashboard/Dashboard";
import { theme } from "./theme/index";
import {createBrowserRouter , RouterProvider,} from "react-router-dom";
import Transaction from "./pages/Transaction/Transaction";
import Support from "./pages/Support/Support";
import Signup from "./pages/Auth/Signup/Signup";
import Signin from "./pages/Auth/Signin/Signin";
import RegisterEmailVerify from "./pages/Auth/RegisterEmailVerify/RegisterEmailVerify";
import RegisterSuccess from "./pages/Auth/RegisterSuccess/RegisterSuccess";
import ForgotPassword from "./pages/Auth/ForgotPassword/ForgotPassword";
import ForgotPasswordSent from "./pages/Auth/ForgotPasswordSent/ForgotPasswordSent";
import ResetPasswordSuccess from "./pages/Auth/ResetPasswordSuccess/ResetPasswordSuccess";
import ResetPassword from "./pages/Auth/ResetPassword/ResetPassword";
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import AuthProvider from "./provider/AuthProvider";
import { CookiesProvider } from "react-cookie";
import ProtectedRoutes from "./components/Auth/ProtectedRoutes";
import AlreadySigninRoutes from "./components/Auth/AlreadySigninRoutes";




function App() {
  const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <ProtectedRoutes>
        <Dashboard />
      </ProtectedRoutes>
    ),
  },
  {
    path: "/transaction",
    element: (
      <ProtectedRoutes>
        <Transaction />
      </ProtectedRoutes>
    ),
  },
  {
    path: "/support",
    element: (
      <ProtectedRoutes>
        <Support />
      </ProtectedRoutes>
    ),
  },
  {
    path: "/signup",
    element: (
      <AlreadySigninRoutes>
       <Signup />
      </AlreadySigninRoutes>
    ),
  },
  {
    path: "/signin",
    element: (
      <AlreadySigninRoutes>
       <Signin />
      </AlreadySigninRoutes>
    ),
  },
  {
    path: "/register-email-verify/:email",
    element: (
      <AlreadySigninRoutes>
       <RegisterEmailVerify />
      </AlreadySigninRoutes>
    ),
  },
  {
    path: "/email-verify/:token",
    element: (
      <AlreadySigninRoutes>
       <RegisterSuccess />
      </AlreadySigninRoutes>
    ),
  },
  {
    path: "/forgot-password",
    element: (
      <AlreadySigninRoutes>
       <ForgotPassword />
      </AlreadySigninRoutes>
    ),
  },
  {
    path: "/forgot-password-sent/:email",
    element: (
      <AlreadySigninRoutes>
       <ForgotPasswordSent />
      </AlreadySigninRoutes>
    ),
  },
  {
    path: "/forgot-password-verify/:token",
    element: (
      <AlreadySigninRoutes>
       <ResetPassword />
      </AlreadySigninRoutes>
    ),
  },
  {
    path: "/reset-password-success",
    element: (
      <AlreadySigninRoutes>
       <ResetPasswordSuccess />
      </AlreadySigninRoutes>
    ),
  },
  
  
]);


  const queryClient = new QueryClient()

  return (
    <CookiesProvider>
    <AuthProvider>
      <ChakraProvider theme={theme}>
        <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
        <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
      </ChakraProvider>
    </AuthProvider>
    </CookiesProvider>
    
  )
}

export default App ;

