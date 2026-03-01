import { View } from "react-native";
import clsx from "clsx";

interface Props {
  activeIndex: number;
  galleryLength: number;
}

const CarouselPagination = ({ activeIndex, galleryLength }: Props) => {
  return (
    <View
      className={
        "absolute bottom-3 w-full flex flex-row justify-center gap-1"
      }
    >
      {Array.from({ length: galleryLength }).map((_, i) => {
        return (
          <View
            key={i}
            className={clsx(
              "h-1 rounded-full",
              activeIndex === i ? "bg-primary w-4" : "bg-white w-1",
            )}
          />
        );
      })}
    </View>
  );
};

export default CarouselPagination;
