"use client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";
import { LoaderIcon } from "lucide-react";
import Image from "next/image";
import { useEffect, useState, useTransition } from "react";
import { toast } from "sonner";
import log_img from "@/public/log_img.jpg";
import Link from "next/link";
import LoginPageLoader from "@/components/ui/LoginLoader";

export function LogForm() {
  const [facebookPending, startFacebookTransition] = useTransition();
  async function signInWithFacebook() {
    startFacebookTransition(async () => {
      await authClient.signIn.social({
        provider: "facebook",
        callbackURL: "/",
      });
    });
  }
  const [googlePending, startGoogleTransition] = useTransition();
  async function signInWithGoogle() {
    startGoogleTransition(async () => {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
        fetchOptions: {
          onSuccess: () => {
            toast.success("Redirect in some seconds...");
          },
          onError: () => {
            toast.error("Server Error Try Again Later");
          },
        },
      });
    });
  }

  const [pageLoad, setPageLoad] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setPageLoad(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (pageLoad) return <LoginPageLoader />;

  return (
    <>
      <div className="min-h-screen flex flex-col gap-4 justify-center items-center bg-gray-200">
        <div className="flex flex-col justify-center items-center gap-3 lg:flex-row ">
          <div className="w-full md:w-1/2 lg:w-1/2">
            <Image
              width={730}
              height={730}
              src={log_img}
              alt="side-login-img"
              className="object-cover rounded-3xl"
            />
          </div>
          <Card className="w-full lg:w-1/2">
            <CardHeader className="text-center">
              <CardTitle className="text-xl">Welcome back</CardTitle>
              <CardDescription>
                Login with your Facebook or Google account
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6">
                <div className="flex flex-col gap-4">
                  {facebookPending ? (
                    <>
                      <div>
                        <LoaderIcon className="size-4 animate-spin" />
                        <span> loading...</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <Button
                        type="button"
                        className="py-2 px-4   flex justify-center items-center bg-blue-600 hover:bg-blue-700 focus:ring-blue-500 focus:ring-offset-blue-200 text-white w-full transition ease-in duration-200 text-center text-base font-semibold shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 rounded-lg"
                      >
                        <svg
                          width="20"
                          height="20"
                          fill="currentColor"
                          className="mr-2"
                          viewBox="0 0 1792 1792"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M1343 12v264h-157q-86 0-116 36t-30 108v189h293l-39 296h-254v759h-306v-759h-255v-296h255v-218q0-186 104-288.5t277-102.5q147 0 228 12z"></path>
                        </svg>
                        Sign in with Facebook
                      </Button>
                    </>
                  )}
                  <div className="flex items-center justify-center dark:bg-gray-700">
                    {googlePending ? (
                      <>
                        <div className="flex gap-2 items-center justify-center w-full border border-gray-300 rounded-lg shadow-md px-6 py-1">
                          <LoaderIcon className="size-4 animate-spin" />
                          <span className="text-black"> loading...</span>
                        </div>
                      </>
                    ) : (
                      <>
                        <Button
                          onClick={signInWithGoogle}
                          className=" w-full flex items-center bg-white dark:bg-gray-900 border border-gray-300 rounded-lg shadow-md px-6 py-2 text-sm font-medium text-gray-800 dark:text-white hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                        >
                          <svg
                            className="h-6 w-6 mr-2"
                            xmlns="http://www.w3.org/2000/svg"
                            xmlnsXlink="http://www.w3.org/1999/xlink"
                            width="800px"
                            height="800px"
                            viewBox="-0.5 0 48 48"
                            version="1.1"
                          >
                            {" "}
                            <title>Google-color</title>{" "}
                            <desc>Created with Sketch.</desc> <defs> </defs>{" "}
                            <g
                              id="Icons"
                              stroke="none"
                              strokeWidth="1"
                              fill="none"
                              fillRule="evenodd"
                            >
                              {" "}
                              <g
                                id="Color-"
                                transform="translate(-401.000000, -860.000000)"
                              >
                                {" "}
                                <g
                                  id="Google"
                                  transform="translate(401.000000, 860.000000)"
                                >
                                  {" "}
                                  <path
                                    d="M9.82727273,24 C9.82727273,22.4757333 10.0804318,21.0144 10.5322727,19.6437333 L2.62345455,13.6042667 C1.08206818,16.7338667 0.213636364,20.2602667 0.213636364,24 C0.213636364,27.7365333 1.081,31.2608 2.62025,34.3882667 L10.5247955,28.3370667 C10.0772273,26.9728 9.82727273,25.5168 9.82727273,24"
                                    id="Fill-1"
                                    fill="#FBBC05"
                                  >
                                    {" "}
                                  </path>{" "}
                                  <path
                                    d="M23.7136364,10.1333333 C27.025,10.1333333 30.0159091,11.3066667 32.3659091,13.2266667 L39.2022727,6.4 C35.0363636,2.77333333 29.6954545,0.533333333 23.7136364,0.533333333 C14.4268636,0.533333333 6.44540909,5.84426667 2.62345455,13.6042667 L10.5322727,19.6437333 C12.3545909,14.112 17.5491591,10.1333333 23.7136364,10.1333333"
                                    id="Fill-2"
                                    fill="#EB4335"
                                  >
                                    {" "}
                                  </path>{" "}
                                  <path
                                    d="M23.7136364,37.8666667 C17.5491591,37.8666667 12.3545909,33.888 10.5322727,28.3562667 L2.62345455,34.3946667 C6.44540909,42.1557333 14.4268636,47.4666667 23.7136364,47.4666667 C29.4455,47.4666667 34.9177955,45.4314667 39.0249545,41.6181333 L31.5177727,35.8144 C29.3995682,37.1488 26.7323182,37.8666667 23.7136364,37.8666667"
                                    id="Fill-3"
                                    fill="#34A853"
                                  >
                                    {" "}
                                  </path>{" "}
                                  <path
                                    d="M46.1454545,24 C46.1454545,22.6133333 45.9318182,21.12 45.6113636,19.7333333 L23.7136364,19.7333333 L23.7136364,28.8 L36.3181818,28.8 C35.6879545,31.8912 33.9724545,34.2677333 31.5177727,35.8144 L39.0249545,41.6181333 C43.3393409,37.6138667 46.1454545,31.6490667 46.1454545,24"
                                    id="Fill-4"
                                    fill="#4285F4"
                                  >
                                    {" "}
                                  </path>{" "}
                                </g>{" "}
                              </g>{" "}
                            </g>{" "}
                          </svg>
                          <span>Continue with Google</span>
                        </Button>
                      </>
                    )}
                  </div>
                </div>
                <div className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
                  <span className="bg-card text-muted-foreground relative z-10 px-2">
                    Or continue with
                  </span>
                </div>
                <div className="grid gap-6">
                  <div className="grid gap-3">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="m@example.com"
                      required
                    />
                  </div>
                  <div className="grid gap-3">
                    <div className="flex items-center">
                      <Label htmlFor="password">Password</Label>
                    </div>
                    <Input id="password" type="password" required />
                  </div>
                  <Button type="submit" className="w-full">
                    Login
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="text-muted-foreground *:[a]:hover:text-primary text-center text-xs text-balance *:[a]:underline *:[a]:underline-offset-4">
          By clicking continue, you agree to our{" "}
          <Link href="#">Terms of Service</Link> and{" "}
          <Link href="#">Privacy Policy</Link>.
        </div>
      </div>
    </>
  );
}
