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
  const [draft, setDraft] = useState(note);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(draft);
    console.log("Saved");
    setEdit(false);
  };

  return (
    <Card className="w-full flex-1 max-w-sm min-w-[350px]">
      <CardHeader>
        <CardTitle>Not tags Provided</CardTitle>
        <CardDescription>Created on -</CardDescription>
        <CardAction>
          <Button variant="link">Sign Up</Button>
        </CardAction>
      </CardHeader>
      <form id="edit-note-form" onSubmit={handleSubmit}>
        <CardContent className="mb-4">
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="email">Title</Label>
              <Input
                id="title"
                type="text"
                placeholder="Just do it..."
                required
                value={draft.title}
                disabled={!edit}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, title: e.target.value }))
                }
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
                value={draft.text}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, text: e.target.value }))
                }
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="tags">Tags</Label>
              <Input
                id="tags"
                type="text"
                placeholder="No tags provided"
                disabled={!edit}
                value={"jajaj"}
              />
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          {edit === true ? (
            <>
              {/* This is the ONLY button that should submit the form */}
              <Button type="submit" className="w-full">
                Save
              </Button>

              {/* Added type="button" to prevent submission */}
              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={() => {
                  setDraft(note); // Revert changes
                  setEdit(false);
                }}
              >
                Cancel
              </Button>
            </>
          ) : (
            <>
              {/* Added type="button" to prevent submission */}
              <Button
                type="button"
                className="w-full"
                onClick={(e) => {
                  e.preventDefault();
                  setEdit(true);
                }}
              >
                Edit
              </Button>

              {/* Added type="button" to prevent submission */}
              <Button type="button" variant="outline" className="w-full">
                Delete
              </Button>
            </>
          )}{" "}
        </CardFooter>
      </form>
    </Card>
  );
}
