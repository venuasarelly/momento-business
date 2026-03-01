import { View } from "react-native";
import clsx from "clsx";

interface Props {
  currentStep: number;
  totalSteps: number;
}

const Stepper = ({ currentStep, totalSteps }: Props) => {
  return (
    <View className={"flex flex-row gap-2 h-3 justify-center"}>
      {Array.from("0".repeat(totalSteps)).map((_, index) => {
        const isCurrent = currentStep - 1 === index;
        const classNames =
          currentStep - 1 > index
            ? "bg-gray"
            : isCurrent
            ? "bg-primary"
            : "bg-transparent border border-solid border-gray";

        return (
          <View
            key={index}
            className={clsx(
              "rounded-lg",
              classNames,
              isCurrent ? "w-12" : "w-6",
            )}
          />
        );
      })}
    </View>
  );
};

export default Stepper;
