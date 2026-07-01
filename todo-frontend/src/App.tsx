import { RouterProvider } from "react-router-dom";
import { router } from "./routes/Index.tsx";
import { useEffect } from "react";
import { setAccessToken } from "./lib/tokenStore.ts";
import { useUtilStore } from "./store/useUtilStore.ts";
import { useShallow } from "zustand/react/shallow";

export default function App() {
  const {authReady, setAuthReady} = useUtilStore(useShallow((state) => ({
    authReady: state.authReady,
    setAuthReady: state.setAuthReady
  })))

  useEffect(() => {
    const silentRefresh = async () => {
      try{
        const response = await fetch("http://localhost:8080/api/v1/auth/refresh", {
          method: "POST",
          credentials: "include",
        })
        if(response.ok){
          const result = await response.json()
          setAccessToken(result.accessToken)
        }
      }catch{ /* empty */ }finally {
        setAuthReady(true)
      }
    }
    silentRefresh()
  }, [setAuthReady])

  if(!authReady){
    return <div>Loading...</div>
  }

  return (
    <div>
      <RouterProvider router={router} />
    </div>
  );
}
