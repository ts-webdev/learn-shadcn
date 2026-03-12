import MyButton from "@/components/reusable/MyButton";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import React from "react";

const page = () => {
  return (
    <div>
      <MyButton title="Logout"/>
      This is Login Page
     <div className="grid grid-cols-3 gap-5">
         <Card>
        <CardHeader>
          <CardTitle>Football</CardTitle>
          <CardDescription>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Alias repellat similique velit voluptatem neque eos magnam animi aut dolores obcaecati?</CardDescription>
          <CardAction>Card Action</CardAction>
        </CardHeader>
        <CardContent>
          <p>Card Content</p>
        </CardContent>
        <CardFooter>
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptas esse expedita porro dolor, consequatur accusamus qui exercitationem quas voluptatibus. Provident officia consectetur neque ea fugit fuga tempora cumque repudiandae iure!</p>
        </CardFooter>
      </Card>
         <Card>
        <CardHeader>
          <CardTitle>Football</CardTitle>
          <CardDescription>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Alias repellat similique velit voluptatem neque eos magnam animi aut dolores obcaecati?</CardDescription>
          <CardAction>Card Action</CardAction>
        </CardHeader>
        <CardContent>
          <p>Card Content</p>
        </CardContent>
        <CardFooter>
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptas esse expedita porro dolor, consequatur accusamus qui exercitationem quas voluptatibus. Provident officia consectetur neque ea fugit fuga tempora cumque repudiandae iure!</p>
        </CardFooter>
      </Card>
         <Card>
        <CardHeader>
          <CardTitle>Football</CardTitle>
          <CardDescription>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Alias repellat similique velit voluptatem neque eos magnam animi aut dolores obcaecati?</CardDescription>
          <CardAction>Card Action</CardAction>
        </CardHeader>
        <CardContent>
          <p>Card Content</p>
        </CardContent>
        <CardFooter>
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptas esse expedita porro dolor, consequatur accusamus qui exercitationem quas voluptatibus. Provident officia consectetur neque ea fugit fuga tempora cumque repudiandae iure!</p>
        </CardFooter>
      </Card>
     </div>
    </div>
  );
};

export default page;
