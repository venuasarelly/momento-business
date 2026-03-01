import Drawer from "@/styles/drawer.component";
import SubcategoryStepContent from "../subcategories/subcategory-step-content.component";
import constants from "../../login.constants";

const { addSubcategories } = constants;

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const SelectSubcategoriesDrawer = ({ isOpen, onClose }: Props) => {
  return (
    <Drawer isOpen={isOpen} onClose={onClose} title={addSubcategories}>
      <SubcategoryStepContent />
    </Drawer>
  );
};

export default SelectSubcategoriesDrawer;
