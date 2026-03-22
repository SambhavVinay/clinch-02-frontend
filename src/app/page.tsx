"use client";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] text-center px-4 py-16 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
      <div className="absolute top-0 -right-4 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000" />

      <div className="relative z-10 max-w-4xl flex flex-col items-center">
        <div className="inline-flex items-center px-3 py-1 mb-6 rounded-full border border-border bg-background/50 backdrop-blur-sm text-sm font-medium text-muted-foreground">
          <span className="flex h-2 w-2 rounded-full bg-indigo-500 mr-2"></span>
          Revolutionize your productivity
        </div>

        <h1 className="text-5xl tracking-tight font-extrabold sm:text-7xl md:text-8xl bg-clip-text text-transparent bg-gradient-to-b from-foreground to-muted-foreground pb-4">
          Task Management,{" "}
          <span className="text-indigo-500 inline-block font-sans">
            Evolved
          </span>
        </h1>

        <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground sm:text-xl relative">
          TaskFlow gives you the sleekest, fastest, and most secure way to
          handle your daily responsibilities. Designed for the minimalists.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/register"
            className={
              buttonVariants({ size: "lg" }) +
              " h-14 px-8 text-base bg-foreground text-background hover:bg-muted-foreground rounded-xl"
            }
          >
            Get Started for Free <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
          <Link
            href="/login"
            className={
              buttonVariants({ size: "lg", variant: "outline" }) +
              " h-14 px-8 text-base border-border hover:bg-accent rounded-xl"
            }
          >
            Log in to your account
          </Link>
        </div>
      </div>
    </div>
  );
}
