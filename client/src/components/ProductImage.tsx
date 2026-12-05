import { useState } from "react";

type ProductImageProps = {
  image: string;
  name: string;
  className: string;
};

function ProductImage({ image, name, className }: ProductImageProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div
      className={`flex items-center justify-center overflow-hidden bg-slate-100 ${className}`}
    >
      {image && !imageFailed ? (
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center text-sm text-slate-500">
          <span className="text-4xl" aria-hidden="true">
            🏋️
          </span>
          <span className="mt-2">Image unavailable</span>
        </div>
      )}
    </div>
  );
}

export default ProductImage;
