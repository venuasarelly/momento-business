import { View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import Button, { EButtonType } from "@/styles/buttons/button.component";
import Drawer from "@/styles/drawer.component";
import { useLoginStore } from "@/store/login.store";
import routes from "@/shared/routes";
import { RootStackParamList } from "@/app/app";
import constants from "./stepper.constants";

const { stopSignup, backToSignup, saveAndGoHome } = constants;

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSave?: () => Promise<void>;
}

const StopSignupDrawer = ({ isOpen, onClose, onSave }: Props) => {
  const { setLoginModal } = useLoginStore();
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  const onSaveClick = async () => {
    onSave && (await onSave?.());
    setLoginModal(null);
    navigation.replace(routes.mainTabs);
  };

  return (
    <Drawer isOpen={isOpen} onClose={onClose} title={stopSignup}>
      <View className={"gap-6 py-4"}>
        <Button
          label={saveAndGoHome}
          type={EButtonType.PRIMARY}
          onPress={onSaveClick}
        />
        <Button label={backToSignup} onPress={onClose} />
      </View>
    </Drawer>
  );
};

export default StopSignupDrawer;
