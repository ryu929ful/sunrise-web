"use client";

import { useMemo } from "react";
import { LexicalExtensionComposer } from "@lexical/react/LexicalExtensionComposer";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { LexicalErrorBoundary } from "@lexical/react/LexicalErrorBoundary";

import { HeadingNode, QuoteNode } from "@lexical/rich-text";
import { ListNode, ListItemNode } from "@lexical/list";
import { LinkNode, AutoLinkNode } from "@lexical/link";
import { defineExtension } from "lexical";
import {
  CodeNode,
  CodeHighlightNode,
} from "@lexical/code";
import { ImageViewerExtension } from "./extensions/ImageViewerExtension";

type Props = {
  content: string;
};
const LexicalRenderer = ({content}:Props) => {
    const extension = useMemo(() => defineExtension({
        name: "SunriseRenderer",
        editable: false,
        $initialEditorState: content || undefined,
        theme: {
          code: "editor-code",
        paragraph: "mb-5 leading-8",
        heading: {
            h1: "mb-8 text-4xl font-bold",
            h2: "mb-6 mt-12 text-3xl font-semibold",
            h3: "mb-4 mt-8 text-2xl font-semibold",
        },
        text: {
            bold: "font-bold",
            italic: "italic",
            underline: "underline",
            strikethrough: "line-through",
        },
        list: {
            ul: "mb-6 list-disc pl-6",
            ol: "mb-6 list-decimal pl-6",
            listitem: "mb-2 leading-8",
        },
        quote: "my-8 border-l-4 border-gray-300 pl-5 italic",
        link: "text-blue-600 underline underline-offset-4",
    },
          dependencies: [
        ImageViewerExtension,
      ],
    nodes: [
        HeadingNode,
        QuoteNode,
        ListNode,
        ListItemNode,
        LinkNode,
        AutoLinkNode,
        CodeNode,
        CodeHighlightNode,
    ],
    onError(error: Error) {
        console.error("Lexical rendering error:", error);
    },

    })
    ,[content]);

    if(!content?.trim()){
        return null
    }
  return (
    <div className="lexical-content">
        <LexicalExtensionComposer key={content} extension={extension}>
        <RichTextPlugin
          contentEditable={
            <ContentEditable className="outline-none" />
          }
          placeholder={null}
          ErrorBoundary={LexicalErrorBoundary}
        />
      </LexicalExtensionComposer>
    </div>
  )
}

export default LexicalRenderer