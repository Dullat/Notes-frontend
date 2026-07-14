import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function Note({ note }) {
  const [edit, setEdit] = useState(false);
  return (
    <Card className="w-full flex-1 max-w-sm min-w-[350px]">
      <CardHeader>
        <CardTitle>Not tags Provided</CardTitle>
        <CardDescription>Created on -</CardDescription>
        <CardAction>
          <Button variant="link">Sign Up</Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <form>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="email">Title</Label>
              <Input
                id="title"
                type="text"
                placeholder="Just do it..."
                required
                value={note.title}
                disabled={!edit}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="content">Content</Label>
              <Textarea
                id="content"
                placeholder="Write your note here..."
                className="min-h-40 resize-none"
                required
                disabled={!edit}
                value={note.text}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="tags">Tags</Label>
              <Input
                id="tags"
                type="text"
                placeholder="No tags provided"
                disabled={!edit}
                value={note?.tags.join(", ")}
              />
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        {edit ? (
          <>
            <Button
              type="submit"
              className="w-full"
              onClick={() => setEdit(true)}
            >
              Save
            </Button>
            <Button variant="outline" className="w-full">
              Cancle
            </Button>
          </>
        ) : (
          <>
            <Button
              type="submit"
              className="w-full"
              onClick={() => setEdit(true)}
            >
              Edit{" "}
            </Button>
            <Button variant="outline" className="w-full">
              Delete
            </Button>
          </>
        )}
      </CardFooter>
    </Card>
  );
}
