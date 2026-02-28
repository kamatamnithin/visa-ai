import { RouterProvider } from "react-router";
import { router } from "./routes";
import { Toaster } from "./components/ui/sonner";
import { useEffect } from "react";
import { initializeDemoAccount } from "./utils/initDemo";

export default function App() {
  useEffect(() => {
    initializeDemoAccount();
    console.log('App rendered');
  }, []);

  return (
    <>
      <div style={{ padding: 20, color: '#333' }}>App is mounting ✅</div>
      <RouterProvider router={router} />
      <Toaster />
    </>
  );
}