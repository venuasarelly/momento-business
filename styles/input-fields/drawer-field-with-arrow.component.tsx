import ArrowDownIcon from "@/assets/icons/arrow-down-icon.svg";
import DrawerField from "./drawer-field.component";
import colors from "../theme/colors";

const { disabled: disabledColor, textSecondary } = colors;

interface Props {
  label: string;
  placeholder: string;
  value: string;
  onChange: () => void;
  isFocused?: boolean;
  rowField?: boolean;
  disabled?: boolean;
}

const DrawerFieldWithArrow = (props: Props) => {
  return (
    <DrawerField
      {...props}
      icon={
        <ArrowDownIcon color={props.disabled ? disabledColor : textSecondary} />
      }
    />
  );
};

export default DrawerFieldWithArrow;
