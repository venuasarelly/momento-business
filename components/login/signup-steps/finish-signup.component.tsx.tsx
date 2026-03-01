import { useEffect } from "react";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import LoginScreen from "@/styles/login-screen.component";
import { useLoginStore } from "@/store/login.store";
import { useUserStore } from "@/store/user.store";
import routes from "@/shared/routes";
import { RootStackParamList } from "@/app/app";
import constants from "../login.constants";

const { finishedSignupTitle, finishedSignupText, finishedSignupBottom } =
  constants;

const FinishSignup = () => {
  const { setLoginModal } = useLoginStore();
  const { user } = useUserStore();
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  useEffect(() => {
    const timeout = setTimeout(() => {
      setLoginModal(null);
      navigation.navigate(routes.mainTabs);
    }, 4000);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <LoginScreen
      title={finishedSignupTitle(user?.name!)}
      subtitle={finishedSignupText}
      bottomText={finishedSignupBottom}
    />
  );
};

export default FinishSignup;
