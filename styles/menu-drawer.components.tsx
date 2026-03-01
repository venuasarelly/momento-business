import { SvgProps } from "react-native-svg";
import Drawer from "@/styles/drawer.component";
import Menu from "@/styles/menu.components";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  items: { name: string; Icon: React.FC<SvgProps>; onPress: () => void }[];
  title?: string;
}

const MenuDrawer = ({ isOpen, onClose, title, items }: Props) => {
  return (
    <Drawer isOpen={isOpen} onClose={onClose} title={title}>
      <Menu items={items} />
    </Drawer>
  );
};

export default MenuDrawer;
