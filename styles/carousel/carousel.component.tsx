import { useCallback, useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  View,
} from "react-native";
import { IImage } from "@/shared/types";
import CarouselPagination from "./carousel-pagination.component";

const { width: windowWidth } = Dimensions.get("window");

interface Props {
  gallery: IImage[];
}

const Carousel = ({ gallery }: Props) => {
  const [index, setIndex] = useState(0);
  const indexRef = useRef(index);
  indexRef.current = index;

  const onScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const slideSize = event.nativeEvent.layoutMeasurement.width;
      const index = event.nativeEvent.contentOffset.x / slideSize;
      const roundIndex = Math.round(index);
      const distance = Math.abs(roundIndex - index);
      const isNoMansLand = 0.4 < distance;

      roundIndex !== indexRef.current && !isNoMansLand && setIndex(roundIndex);
    },
    [],
  );

  const flatListOptimizationProps = {
    initialNumToRender: 1,
    maxToRenderPerBatch: 1,
    removeClippedSubviews: true,
    scrollEventThrottle: 16,
    windowSize: 2,
    getItemLayout: useCallback(
      (_: any, index: number) => ({
        index,
        length: windowWidth,
        offset: index * windowWidth,
      }),
      [],
    ),
  };

  const showPagination = gallery.length > 1;

  return (
    <View className={"relative h-[240px]"} style={{ direction: "ltr" }}>
      <FlatList
        data={gallery}
        renderItem={({ item }) => {
          return (
            <View style={{ width: windowWidth }}>
              <Image
                source={{ uri: item.url }}
                className={"w-full h-[240px]"}
                resizeMode={"cover"}
              />
            </View>
          );
        }}
        pagingEnabled
        horizontal
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        {...flatListOptimizationProps}
      />
      {showPagination && (
        <CarouselPagination
          activeIndex={index}
          galleryLength={gallery.length}
        />
      )}
    </View>
  );
};

export default Carousel;
