import { Outlet } from "react-router";
import Header from "../components/Header/Header";
import { useEffect } from "react";
import $api, { setAccessToken } from "../../shared/axios.instance";
import { useState } from "react";
import { Stack, CircularProgress } from "@mui/material";
import { Toaster } from "@/components/ui/sonner";
import { UserType } from "../types/auth";
import Footer from "@/components/Footer/Footer";
import { RefreshProvider } from "./RefreshContext";

export default function Layout() {
  const [user, setUser] = useState<UserType | null>(null);
  const [isloading, setIsLoading] = useState(true);

  useEffect(() => {
    $api("/tokens/refresh")
      .then((response) => {
        if (response && response.status === 200) {
          setAccessToken(response.data.accessToken);
          setUser(response.data.user);
        }
      })
      .catch((error) => {
        console.log("error ", error);
        setAccessToken("");
        setUser(null);
      })
      .finally(() => setIsLoading(false));
  }, []);

  if (isloading) {
    return (
      <Stack alignItems="center" sx={{ margin: "auto" }}>
        <CircularProgress />
      </Stack>
    );
  }

  return (
    <RefreshProvider user={user}>
      <Stack
        flexDirection="column"
        alignItems="center"
        sx={{ width: "100%", height: "100vh", margin: "0 auto" }}
      >
        <Header user={user} setUser={setUser} />
        <div className="container flex justify-center w-full px-4 mx-auto max-w-7xl grow md:px-14">
          <Outlet context={{ user, setUser }} />
        </div>
        <Toaster duration={1500} visibleToasts={1} position="bottom-right" />
        <Footer />
      </Stack>
    </RefreshProvider>
  );
}
