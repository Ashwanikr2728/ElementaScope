"use client";
import {
  BookOpenIcon,
  HomeIcon,
  Layers2Icon,
  LogOutIcon,
  PinIcon,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function UserMenu() {
  const { data: session } = authClient.useSession();
  console.log("USER IMAGE:", session?.user?.image);

  const router = useRouter();
  const handleSignout = async () => {
    try {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            router.push("/");
          },
        },
      });
    } catch {}
  };
  function getInitials(name: string | null | undefined) {
    if (!name) return "U";
    const words = name.trim().split(" ");
    if (words.length === 1) {
      return words[0].substring(0, 2).toUpperCase();
    }
    return words[0][0].toUpperCase() + words[1][0].toUpperCase();
  }

  return (
    <div className="relative z-1">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-auto p-0 hover:bg-transparent">
            <Avatar>
              {session?.user?.image ? (
                <AvatarImage
                  src={session?.user.image}
                  alt={session?.user.name || "Profile"}
                />
              ) : (
                <AvatarFallback className="w-10 h-10 text-lg flex items-center font-bold bg-blue-500 text-white">
                  {getInitials(session?.user?.name || "User")}
                </AvatarFallback>
              )}
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-62 sm:w-70 md:w-76" align="end">
          <DropdownMenuLabel className="flex min-w-0 flex-col" asChild>
            <div>
              {session ? (
                <>
                  <p>
                    Welcome <span>{session.user.name}</span>
                  </p>
                  <span className="text-muted-foreground truncate text-xs font-normal">
                    {session?.user.email}
                  </span>
                </>
              ) : (
                <>
                  <Link href="/login">
                    <Button>Get Started</Button>
                  </Link>
                </>
              )}
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem>
              <HomeIcon size={16} className="opacity-60" aria-hidden="true" />
              <span>Home</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Layers2Icon
                size={16}
                className="opacity-60"
                aria-hidden="true"
              />
              <span>Resources</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <BookOpenIcon
                size={16}
                className="opacity-60"
                aria-hidden="true"
              />
              <span>Contact</span>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuGroup>
            <DropdownMenuItem>
              <PinIcon size={16} className="opacity-60" aria-hidden="true" />
              <span>About</span>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <div>
              {!session ? (
                <>
                  <span>Login to continue</span>
                </>
              ) : (
                <>
                  <Button
                    className="w-full justify-start"
                    onClick={handleSignout}
                    variant={"destructive"}
                  >
                    <LogOutIcon size={16} className="mr-2" aria-hidden="true" />
                    Logout
                  </Button>
                </>
              )}
            </div>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      </div>
  );
}
