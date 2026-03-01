import { useEffect, useMemo, useState } from "react";
import { ItemType } from "react-native-wheel-picker-expo/lib/typescript/types";
import WheelPickerExpo from "react-native-wheel-picker-expo";
import { ETextColor, Text } from "@/styles/text.component";
import Drawer from "@/styles/drawer.component";
import colors from "@/styles/theme/colors";
import sharedConstants from "@/shared/constants";

const { DEFAULT, PRIMARY } = ETextColor;
const { save } = sharedConstants;

interface Props {
  open: boolean;
  onClose: () => void;
  setSelectedItem: (selectedItem: ItemType) => void;
  items?: ItemType[];
  selectedItem?: ItemType;
}

const SingleWheelDrawer = ({
  open,
  onClose,
  items,
  selectedItem,
  setSelectedItem,
}: Props) => {
  const [currentItem, setCurrentItem] = useState<ItemType>();

  // When drawer opens, if there are items and no selectedItem, select the first one
  useEffect(() => {
    if (open && items && items.length > 0) {
      if (!selectedItem) {
        // No item selected, select the first one
        const firstItem = items[0];
        setCurrentItem(firstItem);
      } else {
        // Item is selected, use it
        setCurrentItem(selectedItem);
      }
    }
  }, [open, items, selectedItem]);

  const onSave = () => {
    currentItem && setSelectedItem(currentItem);
    onClose();
  };

  const onSelectOption = ({ item }: { item: ItemType }) => {
    setCurrentItem(item);
  };

  const startId = useMemo(() => {
    if (!items || items.length === 0) return 0;
    const index = items.findIndex((item) => item.value === selectedItem?.value);
    // If no selectedItem or not found, default to 0 (first item)
    return index >= 0 ? index : 0;
  }, [items, selectedItem]);

  return (
    <Drawer
      isOpen={open}
      onClose={onClose}
      buttonText={save}
      onPress={onSave}
      cancelButton
    >
      <WheelPickerExpo
        key={`wheel-${open}-${startId}`}
        items={items ?? []}
        width={"100%"}
        initialSelectedIndex={startId}
        onChange={onSelectOption}
        selectedStyle={{ borderColor: colors.gray, borderWidth: 2 }}
        renderItem={(item) => (
          <Text
            text={item.label}
            color={currentItem?.label === item.label ? PRIMARY : DEFAULT}
          />
        )}
      />
    </Drawer>
  );
};

export default SingleWheelDrawer;
