import { IAvailability, IServiceFull, IUserRequest, IUser } from "@/shared/types";
import { ELoginModalType } from "@/store/login.store";
import { getIsAvailabilitySubmitDisabledData } from "./event-helpers";
import sharedConstants from "@/shared/constants";

const { availabilitySubmitDisabledMasseges } = sharedConstants;

/**
 * Validates business details fields
 */
export const validateBusinessDetails = (
  signupRequest: IUserRequest | undefined,
  user: IUser | undefined
): { isValid: boolean; message: string } => {
  const currentName = signupRequest?.name !== undefined ? signupRequest.name : user?.name;
  const currentPhone = signupRequest?.display_phone !== undefined ? signupRequest.display_phone : user?.display_phone;
  const currentAddress = signupRequest?.address !== undefined ? signupRequest.address : user?.address;
  
  if (!currentName || !currentPhone || !currentAddress) {
    return { isValid: false, message: "יש למלא שם עסק, טלפון וכתובת" };
  }
  
  return { isValid: true, message: "" };
};

/**
 * Validates services array
 */
export const validateServices = (
  servicesRequest: IServiceFull[]
): { isValid: boolean; message: string } => {
  const activeServices = servicesRequest.filter(service => !(service as any)._destroy);
  
  // Check if there are no active services
  if (activeServices.length === 0) {
    return { isValid: false, message: "יש להוסיף לפחות שירות אחד" };
  }
  
  // Check if any active service has missing fields
  const hasInvalidServices = activeServices.some(service => 
    !service.name || !service.price || !service.time
  );
  
  if (hasInvalidServices) {
    return { isValid: false, message: "יש למלא שם, מחיר ומשך זמן לכל השירותים" };
  }
  
  return { isValid: true, message: "" };
};

/**
 * Validates availability for all days
 */
export const validateAvailability = (
  availability: IAvailability[]
): { isValid: boolean; message: string } => {
  for (const dayAvailability of availability) {
    if (dayAvailability.time && dayAvailability.time.length > 0) {
      const availabilityValidation = getIsAvailabilitySubmitDisabledData(
        dayAvailability.time,
        [],
        []
      );
      
      if (availabilityValidation.disabled) {
        return { isValid: false, message: availabilityValidation.message };
      }
    }
  }
  
  return { isValid: true, message: "" };
};

/**
 * Validates user details (for signup process)
 */
export const validateUserDetails = (
  signupRequest: IUserRequest | undefined,
  user: IUser | undefined,
  emailError: boolean = false
): { isValid: boolean; message: string } => {
  const currentUserName = signupRequest?.user_name !== undefined ? signupRequest.user_name : user?.user_name;
  const currentGender = signupRequest?.gender !== undefined ? signupRequest.gender : user?.gender;
  const currentBirthDate = signupRequest?.birth_date !== undefined ? signupRequest.birth_date : user?.birth_date;
  const currentEmail = signupRequest?.email !== undefined ? signupRequest.email : user?.email;
  
  if (!currentUserName || !currentGender || !currentBirthDate || !currentEmail || emailError) {
    return { isValid: false, message: "יש למלא את כל הפרטים האישיים" };
  }
  
  return { isValid: true, message: "" };
};

/**
 * Combined validation for edit business screen
 */
export const validateEditBusiness = (
  signupRequest: IUserRequest | undefined,
  user: IUser | undefined,
  servicesRequest: IServiceFull[],
  availability: IAvailability[]
): { isValid: boolean; message: string } => {
  // Check business details first
  const businessDetailsValidation = validateBusinessDetails(signupRequest, user);
  if (!businessDetailsValidation.isValid) {
    return businessDetailsValidation;
  }
  
  // Check services
  const servicesValidation = validateServices(servicesRequest);
  if (!servicesValidation.isValid) {
    return servicesValidation;
  }
  
  // Check availability
  const availabilityValidation = validateAvailability(availability);
  if (!availabilityValidation.isValid) {
    return availabilityValidation;
  }
  
  return { isValid: true, message: "" };
};

/**
 * Validation for specific edit step
 */
export const validateEditStep = (
  stepType: ELoginModalType,
  signupRequest: IUserRequest | undefined,
  user: IUser | undefined,
  servicesRequest: IServiceFull[],
  availability: IAvailability[]
): { isValid: boolean; message: string } => {
  switch (stepType) {
    case ELoginModalType.BUSINESS_DETAILS:
      return validateBusinessDetails(signupRequest, user);
    case ELoginModalType.SERVICES:
      return validateServices(servicesRequest);
    case ELoginModalType.AVAILABILITY:
      return validateAvailability(availability);
    default:
      return { isValid: true, message: "" };
  }
};