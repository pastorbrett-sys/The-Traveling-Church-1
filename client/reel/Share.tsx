import { useEffect, useState } from "react";
import { Download, Share2 } from "lucide-react";

// A scripted tap cannot grant browser user activation. Show the actual generated
// image and expose real actions. Only a viewer can send a file off device.
export function Share() {
  const [image, setImage] = useState("");
  const [error, setError] = useState(false);
  useEffect(() => {
    function open() {
      const preview = document.querySelector<HTMLImageElement>(
        'img[alt="Generated verse image"]'
      );
      if (preview) setImage(preview.src);
    }
    window.addEventListener("reel:share", open);
    return () => window.removeEventListener("reel:share", open);
  }, []);
  if (!image) return null;
  const filename = "1 Corinthians 13-4.jpg";
  async function share() {
    try {
      const blob = await (await fetch(image)).blob();
      const file = new File([blob], filename, { type: blob.type });
      await navigator.share({ title: "1 Corinthians 13:4", files: [file] });
    } catch (e) {
      if ((e as Error).name !== "AbortError") setError(true);
    }
  }
  return (
    <div className="share-destinations" data-action="share">
      <strong>Share 1 Corinthians 13:4</strong>
      <div>
        {typeof navigator.share === "function" && (
          <button onClick={share}>
            <Share2 />
            Share image
          </button>
        )}
        <a href={image} download={filename}>
          <Download />
          Save image
        </a>
      </div>
      {error && <p>Sharing unavailable. Save the image instead.</p>}
    </div>
  );
}
