import { useState, useRef } from "react";
import { View, LayoutChangeEvent } from "react-native";
import clsx from "clsx";
import shadows from "./theme/shadows";

interface TooltipProps {
  isVisible: boolean;
  children: React.ReactNode;
  content: React.ReactNode;
  tooltipWidth?: number; // Optional prop for width
}

const Tooltip = ({
  isVisible,
  children,
  content,
  tooltipWidth,
}: TooltipProps) => {
  const [contentHeight, setContentHeight] = useState(0);
  const tooltipRef = useRef<View | null>(null);

  const handleLayout = (event: LayoutChangeEvent) => {
    const { height } = event.nativeEvent.layout;
    setContentHeight(height);
  };

  return (
    <View className="relative z-50 items-center">
      {children}
      {isVisible && (
        <View
          ref={tooltipRef}
          className="absolute px-4 bg-white rounded-2xl"
          style={[
            shadows.shadowMd,
            { top: -contentHeight - 60 },
            tooltipWidth ? { width: tooltipWidth } : null,
          ]}
          onLayout={handleLayout}
        >
          {content}
          <View
            className={clsx(
              "absolute w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent -bottom-1 self-center border-t-4 border-t-white",
            )}
          />
        </View>
      )}
    </View>
  );
};

export default Tooltip;
