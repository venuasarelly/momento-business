import LoginScreen from "@/styles/login-screen.component";
import { ELoginModalType, useLoginStore } from "@/store/login.store";
import constants from "./login.constants";

const { hiTitle, loginText, login, signup } = constants;

const LoginSignup = () => {
  const { setLoginModal, setIsSignup } = useLoginStore();

  const onLoginPress = () => {
    setLoginModal(ELoginModalType.PHONE);
    setIsSignup(false);
  };

  const onSignupPress = () => {
    setLoginModal(ELoginModalType.PHONE);
    setIsSignup(true);
  };

  return (
    <LoginScreen
      title={hiTitle}
      subtitle={loginText}
      primaryButtonText={login}
      defaultButtonText={signup}
      onPrimaryPress={onLoginPress}
      onDefaultPress={onSignupPress}
    />
  );
};

export default LoginSignup;
