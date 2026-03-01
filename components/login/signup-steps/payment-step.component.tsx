import { useEffect, useState } from "react";
import { FlatList, View } from "react-native";
import { ELoginModalType, useLoginStore } from "@/store/login.store";
import { useUserStore } from "@/store/user.store";
import TitleAndText from "@/styles/title-and-text.coomponent";
import StepWrapper from "@/styles/step-wrapper/step-wrapper.component";
import CheckBox from "@/styles/checkbox.component";
import { EPaymentMethod } from "@/shared/types";
import patchUser from "@/utils/api/users/patch-user";
import constants from "../login.constants";

const {
  signup,
  totalSteps,
  paymentMethods,
  paymentMethodsText,
  paymentTextMap,
} = constants;

const PaymentStep = () => {
  const { setLoginModal } = useLoginStore();
  const { user, setUser } = useUserStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [selectedPayments, setSelectedPayments] = useState<EPaymentMethod[]>(
    [],
  );

  useEffect(() => {
    setSelectedPayments(user?.payment_methods ?? []);
  }, [user]);

  const onSelectMethod = (method: EPaymentMethod) => () => {
    if (selectedPayments.includes(method)) {
      const filteredDays = [...selectedPayments].filter(
        (item) => item !== method,
      );
      setSelectedPayments(filteredDays);
    } else {
      setSelectedPayments([...selectedPayments, method]);
    }
  };

  const onNextClick = async () => {
    return (
      setLoading(true),
      patchUser({ payment_methods: selectedPayments })
        .then((res) => {
          setLoginModal(ELoginModalType.IMAGES);
          setUser(res);
        })
        .catch(() => setError(true))
        .finally(() => setLoading(false))
    );
  };

  return (
    <StepWrapper
      text={signup}
      stepNumber={9}
      totalSteps={totalSteps}
      onNext={onNextClick}
      onBack={() => setLoginModal(ELoginModalType.AVAILABILITY)}
      isNextLoading={loading}
      error={error}
    >
      <View className={"flex items-center gap-8"}>
        <TitleAndText title={paymentMethods} text={paymentMethodsText} />
        <FlatList
          data={Object.keys(paymentTextMap)}
          contentContainerClassName={"gap-4"}
          className={"w-full"}
          renderItem={({ item }) => {
            const method = item as EPaymentMethod;
            return (
              <View className={"flex p-6 border border-gray rounded-lg"}>
                <CheckBox
                  text={paymentTextMap[method]}
                  onPress={onSelectMethod(method)}
                  selected={selectedPayments.includes(method)}
                />
              </View>
            );
          }}
        />
      </View>
    </StepWrapper>
  );
};

export default PaymentStep;
