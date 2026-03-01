import React, { useEffect, useState } from "react";
import { FlatList, TouchableOpacity, View, Dimensions } from "react-native";
import Popover from "react-native-popover-view";
import { Text } from "@/styles/text.component";
import { EMenuActionType } from "@/shared/types";
import shadows from "./theme/shadows";

interface Point {
  x: number;
  y: number;
  equals: (other: Point) => boolean;
}

export interface MenuTooltipOption {
  action: EMenuActionType;
  label: string;
}

interface Props {
  visible: boolean;
  options: MenuTooltipOption[];
  onSelect: (action: EMenuActionType) => void;
  onClose: () => void;
  anchorRef: React.RefObject<View>;
}

const MenuTooltip = ({
  visible,
  options,
  onSelect,
  onClose,
  anchorRef,
}: Props) => {
  const [anchorPosition, setAnchorPosition] = useState<Point | null>(null);
  const [adjustedTranslateX, setAdjustedTranslateX] = useState<number>(0);

  const screenWidth = Dimensions.get("window").width;

  useEffect(() => {
    if (anchorRef.current && visible) {
      anchorRef.current.measure((_, __, ___, ____, pageX, pageY) => {
        const newPoint = {
          x: pageX,
          y: pageY,
          equals(other: Point) {
            return this.x === other.x && this.y === other.y;
          },
        };

        setAnchorPosition(newPoint);
        setAdjustedTranslateX(screenWidth - (pageX + 144));
      });
    }
  }, [anchorRef, visible, screenWidth]);

  const onSelectAction = (action: EMenuActionType) => () => {
    onSelect(action);
  };

  return visible ? (
    <Popover
      isVisible={visible}
      onRequestClose={onClose}
      from={anchorPosition}
      arrowSize={{ width: 0, height: 0 }}
      animationConfig={{ duration: 0 }}
      backgroundStyle={{ backgroundColor: "transparent" }}
      popoverStyle={{
        transform: [{ translateX: -adjustedTranslateX - 12 }],
        ...shadows.shadowMd,
      }}
    >
      <View className={"bg-white rounded-lg w-36"}>
        <FlatList
          data={options}
          ItemSeparatorComponent={() => (
            <View className={"h-[1px] w-full bg-gray"} />
          )}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={onSelectAction(item.action)}
              className={"items-center p-3"}
            >
              <Text semiBold text={item.label} />
            </TouchableOpacity>
          )}
        />
      </View>
    </Popover>
  ) : null;
};

export default MenuTooltip;
