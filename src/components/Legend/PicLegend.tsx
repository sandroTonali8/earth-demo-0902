import { useRef, useState } from "react";

interface PicLegendProps {
  src: string;
  radio?: number;
}

const PicLegend: React.FC<PicLegendProps> = ({ src, radio = 1 }) => {
  const ref = useRef<HTMLImageElement>(null);
  const [width, setWidth] = useState<number | undefined>(undefined);

  return (
    <img
      width={width}
      ref={ref}
      src={src}
      onLoad={(e) => {
        setWidth(e.currentTarget.width * radio);
      }}
    />
  );
};

export default PicLegend;
