"use client";

import { useEffect, useRef, useState } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import BulletList from "@tiptap/extension-bullet-list";
import OrderedList from "@tiptap/extension-ordered-list";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import { createClient } from "@/lib/supabase/client";

const supabase = createClient();

type Props = {
  content: string;
  onChange: (content: string) => void;
};

export default function BlogEditor({ content, onChange }: Props) {
  const fileInput = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({ bulletList: false, orderedList: false }),
      BulletList,
      OrderedList,
      Image,
      Link.configure({ openOnClick: false }),
    ],
    content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class:
          "min-h-[300px] p-5 text-base leading-8 text-[#44463F] outline-none",
      },
    },
  });

  useEffect(() => {
    if (editor && editor.getHTML() !== content) {
      editor.commands.setContent(content || "", { emitUpdate: false });
    }
  }, [content, editor]);

  async function uploadImage(file: File) {
    if (!editor) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
    ];

    if (!allowedTypes.includes(file.type)) {
      setUploadError("Only JPEG, PNG, WebP, and GIF images are allowed.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setUploadError("Image size must be less than 5 MB.");
      return;
    }

    setUploading(true);
    setUploadError("");

    const extension = file.name.split(".").pop() || "jpg";
    const fileName = `${crypto.randomUUID()}.${extension}`;
    const filePath = `articles/${fileName}`;

    const { error } = await supabase.storage
      .from("Image blog")
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: false,
      });

    if (error) {
      setUploadError(error.message);
      setUploading(false);
      return;
    }

    const { data } = supabase.storage
      .from("Image blog")
      .getPublicUrl(filePath);

    const alt = window.prompt("Enter descriptive Alt Text for this image:");

    if (alt === null || !alt.trim()) {
      setUploadError("Alt Text is required for every article image.");
      setUploading(false);
      return;
    }

    editor.chain().focus().setImage({
      src: data.publicUrl,
      alt: alt.trim(),
    }).run();

    setUploading(false);
  }

  function editImageAlt() {
    if (!editor || !editor.isActive("image")) {
      setUploadError("Select an image first, then edit its Alt Text.");
      return;
    }

    const currentAlt = editor.getAttributes("image").alt || "";
    const alt = window.prompt("Edit image Alt Text:", currentAlt);

    if (alt === null) return;

    if (!alt.trim()) {
      setUploadError("Alt Text is required.");
      return;
    }

    editor.chain().focus().updateAttributes("image", {
      alt: alt.trim(),
    }).run();

    setUploadError("");
  }

  if (!editor) return null;

  const toolClass = (active = false) =>
    `rounded-lg border px-3 py-2 text-sm ${
      active
        ? "border-[#8DAA22] bg-[#EEF4DF] text-[#526B18]"
        : "border-black/10 bg-white text-[#44463F]"
    }`;

  return (
    <div className="overflow-hidden rounded-xl border border-black/15 bg-white">
      <input
        ref={fileInput}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) uploadImage(file);
          e.target.value = "";
        }}
      />

      <div className="flex flex-wrap gap-2 border-b border-black/10 bg-[#F7F7F2] p-3">
        <button
          type="button"
          className={toolClass(editor.isActive("bold"))}
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          Bold
        </button>

        <button
          type="button"
          className={toolClass(editor.isActive("italic"))}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          Italic
        </button>

        <button
          type="button"
          className={toolClass(editor.isActive("heading", { level: 2 }))}
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        >
          H2
        </button>

        <button
          type="button"
          className={toolClass(editor.isActive("heading", { level: 3 }))}
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
        >
          H3
        </button>

        <button
          type="button"
          className={toolClass(editor.isActive("bulletList"))}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        >
          Bullets
        </button>

        <button
          type="button"
          className={toolClass(editor.isActive("orderedList"))}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        >
          Numbered List
        </button>

        <button
          type="button"
          className={toolClass(editor.isActive("link"))}
          onClick={() => {
            const url = window.prompt("Enter link URL");
            if (url) {
              editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
            }
          }}
        >
          Link
        </button>

        <button
          type="button"
          className={toolClass()}
          onClick={() => {
            const url = window.prompt("Enter image URL");
            if (url) editor.chain().focus().setImage({ src: url }).run();
          }}
        >
          Add Image URL
        </button>

        <button
          type="button"
          className={toolClass()}
          disabled={uploading}
          onClick={() => fileInput.current?.click()}
        >
          {uploading ? "Uploading..." : "Upload Image"}
        </button>
          <button
            type="button"
            onClick={editImageAlt}
            className={toolClass()}
          >
            Edit Image Alt
          </button>

        <button
          type="button"
          className={toolClass()}
          onClick={() => editor.chain().focus().undo().run()}
        >
          Undo
        </button>

        <button
          type="button"
          className={toolClass()}
          onClick={() => editor.chain().focus().redo().run()}
        >
          Redo
        </button>
      </div>

      {uploadError && (
        <p className="bg-red-50 px-4 py-2 text-sm text-red-700">
          {uploadError}
        </p>
      )}

      <EditorContent editor={editor} />
    </div>
  );
}
