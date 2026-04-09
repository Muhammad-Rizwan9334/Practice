"use client";
import {Card,CardContent,CardHeader,CardTitle} from "@/components/ui/card"
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";

import { useAuth } from "../context/AuthContext";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";

const SignupSchema = z.object({
  name: z.string().min(1, "Name is required"),
  cnic: z
    .string()
    .min(13, "CNIC must be 13 digits")
    .max(13, "CNIC must be 13 digits"),
  email: z.string().email("Invalid Email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type SignupFormData = z.infer<typeof SignupSchema>;

export default function SignupPage() {
  const { setUser } = useAuth();
  const router = useRouter();

  const { mutate: SignUp, isPending } = useMutation({
    mutationFn: async (data: SignupFormData) => {
      const response = await axios.post("/api/signup", data);
      return response.data;
    },

    onSuccess: (data) => {
      setUser(data.user, data.token);
      router.push("/Login");
    },

    onError: (error: any) => {
      console.log(error?.message || "Signup failed");
    },
  });

  const form = useForm<SignupFormData>({
    resolver: zodResolver(SignupSchema),
    defaultValues: {
      name: "",
      cnic: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = (data: SignupFormData) => {
    console.log(data)
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <Card className="w-[380px] shadow-lg border-0 ring-0">
        <CardHeader>
          <CardTitle className="text-center">Sign Up</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter your name" className="focus:ring-blue-500 border:ring-blue-500 focus:ring-1"{...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="cnic"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>CNIC</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter your  CNIC " {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="Enter your email"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        placeholder="Enter your  password"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className=" mt-10 mb-5 w-full" disabled={isPending}>
                {isPending ? "Signing up..." : "Sign Up"}
              </Button>

              <p className="text-center text-sm ">
                Already have an Accout ? {""}
                <span
                  className="text-blue-600 cursor-pointer"
                  onClick={() => router.push("/Login")}
                >
                  Login
                </span>
              </p>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
