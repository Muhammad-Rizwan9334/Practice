"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { useMutation } from "@tanstack/react-query";
import {useRouter} from 'next/navigation'
import axios from "axios";


const todoSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
});

type TodoFormData = z.infer<typeof todoSchema>;

export default function CreateTodoPage() {
  const router=useRouter()

  const {mutate}=useMutation({
    mutationFn:async (data:TodoFormData)=>{
      const response= await axios.post("https://0z4xjlw2-4000.asse.devtunnels.ms/api/todo",data)
      return response.data

    },
    
  onSuccess: (data) => {
  router.push("/todo"); 
},
    onError: (error:any) =>{
      console.log(error)
    }
  
  })


  const form = useForm<TodoFormData>({
    resolver: zodResolver(todoSchema),
    defaultValues: {
      title: "",
      description: "",
    },
  });

  const onSubmit = (data: TodoFormData) => {
    mutate(data)
  };

  return (
    <div className="max-w-sm mx-auto mt-10 p-6 border rounded-xl shadow-md bg-white">
      <h2 className="text-2xl font-bold mb-6 text-center">Create a Todo</h2>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Title</FormLabel>
                <FormControl>
                  <Input placeholder="Enter title" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Textarea rows={2} placeholder="Enter description" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" className="w-full mt-15 mb-2">
            Create
          </Button>
        </form>
      </Form>
    </div>
  );
}