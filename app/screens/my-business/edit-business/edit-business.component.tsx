import { useEffect, useState, useMemo } from "react";
import { FlatList, Pressable, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { ScrollView } from "react-native-gesture-handler";
import { RootStackParamList } from "@/app/app";
import ImagesStepContent, {
  IFiles,
} from "@/components/login/signup-steps/images/images-step-content.component";
import {
  constructFilesToUpload,
  constructImagesToSend,
} from "@/components/login/signup-steps/images/upload-images-helpers";
import loginConstants from "@/components/login/login.constants";
import ScreenWithBackWrapper from "@/components/screen-with-back-wrapper/screen-with-back-wrapper.component";
import { prepareServices } from "@/components/login/signup-steps/services/services-helpers";
import { IAvailability, IServiceFull, IUserRequest } from "@/shared/types";
import sharedConstants from "@/shared/constants";
import Button, { EButtonType } from "@/styles/buttons/button.component";
import { ETextColor, Text } from "@/styles/text.component";
import colors from "@/styles/theme/colors";
import patchUser from "@/utils/api/users/patch-user";
import getAvailability from "@/utils/api/availability/get-availability";
import postAvailability from "@/utils/api/availability/post-availability";
import postServices from "@/utils/api/services/post-services";
import { validateEditBusiness } from "@/utils/helpers/validation-helpers";
import { useUserStore } from "@/store/user.store";
import { ELoginModalType, useLoginStore } from "@/store/login.store";
import BackIcon from "@/assets/icons/back-icon.svg";
import constants from "../my-business.constants";
import EditStepDrawer from "./edit-step-drawer.component";

const { editBusiness, businessDetails, categoriesAndServices, editSubtitle } =
  constants;
const { requestFailed, cancel, save } = sharedConstants;
const { openingHours } = loginConstants;

const EditBusiness = () => {
  const { user, setUser } = useUserStore();
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [stepType, setStepType] = useState<ELoginModalType | null>(null);
  const [signupRequest, setSignupRequest] = useState<IUserRequest>({});
  const [availability, setAvailability] = useState<IAvailability[]>([]);
  const [files, setFiles] = useState<IFiles>({
    profile: null,
    attachments: [],
  });

  const { services, fetchServices } = useLoginStore();
  const [servicesRequest, setServicesRequest] = useState<IServiceFull[]>(
    services ?? [],
  );

  const { disabled: isSaveDisabled, message: validationMessage } = useMemo(() => {
    const validation = validateEditBusiness(signupRequest, user || undefined, servicesRequest, availability);
    return {
      disabled: !validation.isValid,
      message: validation.message,
    };
  }, [signupRequest, user, servicesRequest, availability]);

  useEffect(() => {
    getAvailability().then((res) => setAvailability(res));
    fetchServices();
  }, []);

  useEffect(() => {
    services && setServicesRequest(services);
  }, [services]);

  const editItems = [
    {
      key: ELoginModalType.BUSINESS_DETAILS,
      title: businessDetails,
      text: editSubtitle(businessDetails),
    },
    {
      key: ELoginModalType.AVAILABILITY,
      title: openingHours,
      text: editSubtitle(openingHours),
    },
    {
      key: ELoginModalType.SERVICES,
      title: categoriesAndServices,
      text: editSubtitle(categoriesAndServices),
    },
  ];

  const onBack = () => navigation.goBack();

  const onEdit = (type: ELoginModalType) => () => {
    setStepType(type);
  };

  const onSaveAndClose = async () => {
    setLoading(true);
    const filesToUpload = constructFilesToUpload(files);
    const requestWithImages = await constructImagesToSend(
      signupRequest ?? {},
      filesToUpload,
      files,
    );

    postServices(prepareServices(servicesRequest))
      .then(async () => {
        availability?.length && (await postAvailability(availability));
      })
      .then(() => patchUser({ ...requestWithImages }))
      .then((res) => {
        setUser(res);
        onBack();
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  };

  return (
    <ScreenWithBackWrapper onBack={onBack} title={editBusiness}>
      <>
        <ScrollView
          className={"gap-4 max-h-[82%]"}
          contentContainerClassName={"gap-4 flex-grow px-4"}
          keyboardShouldPersistTaps={"handled"}
        >
          <ImagesStepContent
            files={files}
            setFiles={setFiles}
            signupRequest={signupRequest}
            setSignupRequest={setSignupRequest}
          />
          <FlatList
            scrollEnabled={false}
            data={editItems}
            ItemSeparatorComponent={() => (
              <View className={"h-[1px] w-full bg-grayBackground"} />
            )}
            contentContainerClassName={"gap-4 h-full"}
            renderItem={({ item: { key, title, text } }) => (
              <Pressable
                className={"w-full flex-row justify-between items-center"}
                onPress={onEdit(key)}
              >
                <View key={key} className={"py-2 max-w-[80%]"}>
                  <Text text={title} semiBold />
                  <Text
                    text={text}
                    color={ETextColor.SECONDARY}
                    className={"line-clamp-1 truncate"}
                  />
                </View>
                <BackIcon
                  color={colors.gray}
                  style={{ transform: [{ rotate: "180deg" }] }}
                />
              </Pressable>
            )}
          />
        </ScrollView>
        <EditStepDrawer
          type={stepType}
          signupRequest={signupRequest}
          setSignupRequest={
            setSignupRequest as React.Dispatch<
              React.SetStateAction<IUserRequest | undefined>
            >
          }
          servicesRequest={servicesRequest}
          setServicesRequest={setServicesRequest}
          setError={setError}
          onClose={() => setStepType(null)}
          availability={availability}
          setAvailability={setAvailability}
        />
        <View className={"gap-1 items-center px-4"}>
          {error && (
            <Text
              className={"text-xs"}
              text={requestFailed}
              color={ETextColor.DANGER}
            />
          )}
          {validationMessage && (
            <Text
              className={"text-xs text-center"}
              text={validationMessage}
              color={ETextColor.DANGER}
            />
          )}
          <View className={"flex flex-row gap-4 w-full"}>
            <Button label={cancel} onPress={onBack} buttonsRow />
            <Button
              label={save}
              type={EButtonType.PRIMARY}
              onPress={onSaveAndClose}
              buttonsRow
              loading={loading}
              disabled={isSaveDisabled}
            />
          </View>
        </View>
      </>
    </ScreenWithBackWrapper>
  );
};

export default EditBusiness;
