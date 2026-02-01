import { useRef } from "react";
interface Props {
  src: string;
}
export default function ImageScroll({ src }: Props) {
  const boxRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const onEnter = () => {
    const img = imgRef.current;
    const box = boxRef.current;
    if (!img || !box) return;

    const overflow = img.scrollHeight - box.clientHeight;
    if (overflow > 0) {
      img.style.transform = `translateY(-${overflow}px)`;
    }
  };

  const onLeave = () => {
    if (imgRef.current) {
      imgRef.current.style.transform = `translateY(0px)`;
    }
  };
  return (
    <div className="imgbox border-1 border p-3 mb-3">
    <div
      className="portfoliobox "
      ref={boxRef}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <img
        ref={imgRef}
        style={{
          width: "100%",
          height: "auto",
          display: "block",
          transition: "transform 4s linear",
          willChange: "transform",
        }}
        src={src}
      />
    </div>
    <div className="mt-3">
         <a className="bg-primary text-white btn rounded-1 py-1" href="" target="_blank">View Now</a>
    </div>
    </div>
  );
}
