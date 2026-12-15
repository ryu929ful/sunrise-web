import { defineExtension } from "@lexical/extension";
import { ImageNode } from "../nodes/ImageNode";

export const ImageViewerExtension = defineExtension({
    name:"sunrise/imageViewer",
    nodes:() => [ImageNode]
})