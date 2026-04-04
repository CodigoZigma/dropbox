import Link from "next/link";
import React from "react";
import Image from "next/image";
import { SignedIn, UserButton } from "@clerk/nextjs";
import { SignedOut, SignInButton } from "@clerk/nextjs";
import { ThemeToggler } from "./ThemeToggler";
type Props = {};

const Header = (props: Props) => {
  return (
    <header className="flex items-center justify-between">
      <Link href="/" className="flex items-center space-x-2">
        <div className="bg-[#0160FE] w-fit">
          <Image
            src="https://www.shareicon.net/download/2048x2048/2015/08/10/82855_dropbox_4096x4096.png"
            alt="dropbox logo"
            className="invert"
            height={50}
            width={50}
          />
        </div>
        <h1 className="font-bold text-Xl">Dropbox</h1>
      </Link>

      <div className="px-5 space-x-2 items-center">
        <ThemeToggler />
        <SignedIn>
          <UserButton />
        </SignedIn>
        <SignedOut>
          <SignInButton mode={"modal"} />
        </SignedOut>
      </div>
    </header>
  );
};

export default Header;
