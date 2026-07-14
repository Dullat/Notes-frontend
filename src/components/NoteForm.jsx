import React, { useState } from "react";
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
import { useNotes } from "@/context/NotesContext.jsx";

export function NoteForm() {
  const [note, setNote] = useState({
    title: "",
    text: "",
    tags: [],
  });

  const [tagsInput, setTags] = useState("");

  const { addNote } = useNotes();

  const handleSubmit = (e) => {
    e.preventDefault();

    const newNote = {
      ...note,
      tags: tagsInput
        ?.split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
    };

    addNote({ ...newNote });

    setNote({
      title: "",
      text: "",
      tags: [],
    });
    setTags("");
  };

  React.useEffect(() => {
    console.log(note, tagsInput);

    return () => {
      return;
    };
  }, [tagsInput]);

  return (
    <Card className="w-full flex-1 max-w-sm min-w-[350px]">
      <CardHeader>
        <CardTitle>Create New Note</CardTitle>
        <CardDescription>
          Write down your thoughts and save them for later.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form id="note-form" onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              type="text"
              placeholder="Enter note title..."
              required
              onChange={(e) =>
                setNote((prev) => ({ ...prev, title: e.target.value }))
              }
              value={note?.title}
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="content">Content</Label>
            <Textarea
              id="content"
              placeholder="Write your note here..."
              className="min-h-40 resize-none"
              required
              onChange={(e) =>
                setNote((prev) => ({ ...prev, text: e.target.value }))
              }
              value={note?.text}
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="tags">Tags (Optional)</Label>
            <Input
              id="tags"
              type="text"
              placeholder="work, ideas, personal"
              onChange={(e) => setTags(e.target.value)}
              value={tagsInput}
            />
          </div>
        </form>
      </CardContent>

      <CardFooter className="flex flex-col gap-2">
        <Button type="submit" className="w-full" form="note-form">
          Create Note
        </Button>
        <Button variant="outline" type="button" className="w-full">
          Cancel
        </Button>
      </CardFooter>
    </Card>
  );
}
