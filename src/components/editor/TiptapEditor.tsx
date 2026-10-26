'use client';

import React, { useRef, useState, useCallback } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import ImageExtension from '@tiptap/extension-image';
import LinkExtension from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';
import { BubbleMenu } from '@tiptap/react/menus';
import { FloatingMenu } from '@tiptap/react/menus';
import {
  Bold,
  Italic,
  Link as LinkIcon,
  Quote,
  Plus,
  Image as ImageIcon,
  Minus,
  MessageSquareLock,
  Loader2,
  Check,
  X,
} from 'lucide-react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

interface TiptapEditorProps {
  content: string;
  onChange: (html: string) => void;
  onFirstImageExtracted?: (url: string) => void;
}

export default function TiptapEditor({
  content,
  onChange,
  onFirstImageExtracted,
}: TiptapEditorProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isFloatingOpen, setIsFloatingOpen] = useState(false);
  const [linkInputOpen, setLinkInputOpen] = useState(false);
  const [linkUrl, setLinkUrl] = useState('');
  const [noteNotice, setNoteNotice] = useState(false);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
        horizontalRule: {},
        blockquote: {},
      }),
      ImageExtension.configure({
        inline: false,
        allowBase64: true,
      }),
      LinkExtension.configure({
        openOnClick: false,
        autolink: true,
        defaultProtocol: 'https',
      }),
      Placeholder.configure({
        placeholder: 'Tulis cerita atau isi artikel Anda di sini...',
      }),
    ],
    content: content || '',
    editorProps: {
      attributes: {
        class:
          'tiptap prose dark:prose-invert max-w-none text-slate-800 dark:text-gray-200 focus:outline-none min-h-[500px] leading-relaxed',
      },
    },
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      onChange(html);

      // Extract first image for thumbnail if available
      if (onFirstImageExtracted) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        const firstImg = doc.querySelector('img');
        if (firstImg && firstImg.src) {
          onFirstImageExtracted(firstImg.src);
        }
      }
    },
  });

  // Sync external content changes (for edit mode)
  React.useEffect(() => {
    if (editor && content && editor.getHTML() !== content && !editor.isFocused) {
      editor.commands.setContent(content);
    }
  }, [editor, content]);

  // Handle Image Upload directly to Supabase Storage (news-images)
  const handleImageUpload = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file || !editor) return;

      setIsUploading(true);

      try {
        if (isSupabaseConfigured()) {
          const fileExt = file.name.split('.').pop();
          const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExt}`;
          const filePath = `news/${fileName}`;

          const { error: uploadError } = await supabase.storage
            .from('news-images')
            .upload(filePath, file, {
              cacheControl: '3600',
              upsert: false,
            });

          if (uploadError) {
            throw uploadError;
          }

          const { data: publicUrlData } = supabase.storage
            .from('news-images')
            .getPublicUrl(filePath);

          const publicUrl = publicUrlData.publicUrl;

          // Insert image into TipTap
          editor.chain().focus().setImage({ src: publicUrl }).run();
          if (onFirstImageExtracted) {
            onFirstImageExtracted(publicUrl);
          }
        } else {
          // Local fallback preview
          const localUrl = URL.createObjectURL(file);
          editor.chain().focus().setImage({ src: localUrl }).run();
        }
      } catch (err: unknown) {
        console.error('Image upload failed:', err);
        const msg = err instanceof Error ? err.message : 'Gagal mengunggah gambar.';
        alert(`Upload error: ${msg}`);
      } finally {
        setIsUploading(false);
        setIsFloatingOpen(false);
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      }
    },
    [editor, onFirstImageExtracted]
  );

  // Set / Unset Link
  const handleSetLink = () => {
    if (!editor) return;
    if (!linkUrl) {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      setLinkInputOpen(false);
      return;
    }
    const formattedUrl = linkUrl.startsWith('http') ? linkUrl : `https://${linkUrl}`;
    editor.chain().focus().extendMarkRange('link').setLink({ href: formattedUrl }).run();
    setLinkInputOpen(false);
    setLinkUrl('');
  };

  // Private Note Trigger (Medium-style comment)
  const handlePrivateNote = () => {
    console.log('Private note triggered for selection');
    setNoteNotice(true);
    setTimeout(() => setNoteNotice(false), 2500);
  };

  if (!editor) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="animate-spin text-accent" size={32} />
      </div>
    );
  }

  return (
    <div className="relative w-full">
      {/* Hidden File Input for Image Upload */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        className="hidden"
      />

      {/* ── 1. BUBBLE MENU (Popup on Text Highlight) ── */}
      <BubbleMenu
        editor={editor}
        className="relative z-50 flex items-center gap-0.5 rounded-xl bg-white dark:bg-[#161B22] border border-slate-200 dark:border-white/10 px-1.5 py-1 shadow-2xl backdrop-blur-xl text-slate-800 dark:text-white animate-in fade-in zoom-in-95 duration-150"
      >
        {/* Tooltip triangle indicator */}
        <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white dark:bg-[#161B22] border-r border-b border-slate-200 dark:border-white/10 rotate-45 pointer-events-none" />

        {/* Link Input Box in Bubble Menu */}
        {linkInputOpen ? (
          <div className="flex items-center gap-1.5 px-1 py-0.5">
            <input
              type="text"
              placeholder="https://..."
              value={linkUrl}
              onChange={(e) => setLinkUrl(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSetLink()}
              autoFocus
              className="px-2 py-1 text-xs bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/15 rounded-lg text-slate-900 dark:text-white outline-none w-44"
            />
            <button
              onClick={handleSetLink}
              className="p-1 text-accent hover:text-accent-dark transition-colors cursor-pointer"
            >
              <Check size={14} />
            </button>
            <button
              onClick={() => setLinkInputOpen(false)}
              className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors cursor-pointer"
            >
              <X size={14} />
            </button>
          </div>
        ) : (
          <>
            {/* Bold (B) */}
            <button
              type="button"
              onClick={() => editor.chain().focus().toggleBold().run()}
              className={`p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 transition-colors font-bold text-xs cursor-pointer ${
                editor.isActive('bold') ? 'text-accent bg-slate-100 dark:bg-white/10' : 'text-slate-700 dark:text-gray-300'
              }`}
              title="Bold"
            >
              <Bold size={15} />
            </button>

            {/* Italic (i) */}
            <button
              type="button"
              onClick={() => editor.chain().focus().toggleItalic().run()}
              className={`p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 transition-colors text-xs cursor-pointer ${
                editor.isActive('italic') ? 'text-accent bg-slate-100 dark:bg-white/10' : 'text-slate-700 dark:text-gray-300'
              }`}
              title="Italic"
            >
              <Italic size={15} />
            </button>

            {/* Link (Chain Icon) */}
            <button
              type="button"
              onClick={() => {
                setLinkUrl(editor.getAttributes('link').href || '');
                setLinkInputOpen(true);
              }}
              className={`p-1.5 rounded hover:bg-white/10 transition-colors ${
                editor.isActive('link') ? 'text-[#72A0C1] bg-white/10' : 'text-gray-300'
              }`}
              title="Link"
            >
              <LinkIcon size={15} />
            </button>

            {/* Vertical Divider */}
            <div className="h-4 w-[1px] bg-white/15 mx-1" />

            {/* Heading 1 (Large T) */}
            <button
              type="button"
              onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
              className={`px-2 py-1 rounded hover:bg-white/10 transition-colors font-heading font-extrabold text-sm ${
                editor.isActive('heading', { level: 1 })
                  ? 'text-[#72A0C1] bg-white/10'
                  : 'text-gray-300'
              }`}
              title="Heading 1"
            >
              T
            </button>

            {/* Heading 2 (Small T) */}
            <button
              type="button"
              onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
              className={`px-1.5 py-1 rounded hover:bg-white/10 transition-colors font-heading font-bold text-xs ${
                editor.isActive('heading', { level: 2 })
                  ? 'text-[#72A0C1] bg-white/10'
                  : 'text-gray-300'
              }`}
              title="Heading 2"
            >
              t
            </button>

            {/* Blockquote (Quote Icon) */}
            <button
              type="button"
              onClick={() => editor.chain().focus().toggleBlockquote().run()}
              className={`p-1.5 rounded hover:bg-white/10 transition-colors ${
                editor.isActive('blockquote') ? 'text-[#72A0C1] bg-white/10' : 'text-gray-300'
              }`}
              title="Blockquote"
            >
              <Quote size={15} />
            </button>

            {/* Vertical Divider */}
            <div className="h-4 w-[1px] bg-white/15 mx-1" />

            {/* Private Note / Comment (Speech bubble with lock) */}
            <button
              type="button"
              onClick={handlePrivateNote}
              className="p-1.5 rounded hover:bg-white/10 transition-colors text-gray-300 hover:text-[#72A0C1]"
              title="Private Note"
            >
              <MessageSquareLock size={15} />
            </button>
          </>
        )}
      </BubbleMenu>

      {/* ── 2. FLOATING MENU (Medium '+' on Empty Block) ── */}
      <FloatingMenu
        editor={editor}
        className="flex items-center gap-2 -ml-8 sm:-ml-12 md:-ml-14 transition-all duration-200"
      >
        {/* Circular '+' Trigger Button */}
        <button
          type="button"
          onClick={() => setIsFloatingOpen(!isFloatingOpen)}
          className={`w-8 h-8 rounded-full border flex items-center justify-center transition-transform duration-200 cursor-pointer ${
            isFloatingOpen
              ? 'rotate-45 bg-slate-200 dark:bg-white/15 border-slate-300 dark:border-white/30 text-slate-800 dark:text-white'
              : 'bg-slate-100 dark:bg-white/5 border-slate-300 dark:border-white/20 text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:border-accent'
          }`}
          title="Tambah Media atau Pemisah"
        >
          <Plus size={16} />
        </button>

        {/* Floating Options (Image & Divider) */}
        {isFloatingOpen && (
          <div className="flex items-center gap-1.5 p-1 rounded-full bg-white dark:bg-[#161B22] border border-slate-200 dark:border-white/15 shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-left-2 duration-150">
            {/* Upload Image Option */}
            <button
              type="button"
              disabled={isUploading}
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 text-slate-700 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white transition-colors text-xs font-medium cursor-pointer"
              title="Upload Image"
            >
              {isUploading ? (
                <Loader2 size={15} className="animate-spin text-accent" />
              ) : (
                <ImageIcon size={15} className="text-accent" />
              )}
              <span>Gambar</span>
            </button>

            {/* Divider (Horizontal Rule) Option */}
            <button
              type="button"
              onClick={() => {
                editor.chain().focus().setHorizontalRule().run();
                setIsFloatingOpen(false);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 text-slate-700 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white transition-colors text-xs font-medium cursor-pointer"
              title="Insert Divider"
            >
              <Minus size={15} className="text-slate-400 dark:text-gray-400" />
              <span>Pemisah</span>
            </button>
          </div>
        )}
      </FloatingMenu>

      {/* Private note notification pill */}
      {noteNotice && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-[#161B22] border border-accent/40 text-accent text-xs font-semibold shadow-2xl animate-in fade-in slide-in-from-bottom-2">
          <MessageSquareLock size={15} />
          <span>Private Note dicatat ke konsol editor.</span>
        </div>
      )}

      {/* ── 3. TipTap Editor Canvas ── */}
      <div className="min-h-[500px]">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
