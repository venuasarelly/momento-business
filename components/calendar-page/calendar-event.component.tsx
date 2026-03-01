import { Dispatch, SetStateAction, useEffect, useRef, useState } from "react";
import { useWindowDimensions, View } from "react-native";
import clsx from "clsx";
import { ETextColor, Text } from "@/styles/text.component";
import Avatar from "@/styles/avatar.component";
import shadows from "@/styles/theme/shadows";
import colors from "@/styles/theme/colors";
import IconButton from "@/styles/buttons/icon-button.component";
import { EEventStatus, IAppointment, ITimeSlot } from "@/shared/types";
import { callPhone, getEventData } from "@/utils/helpers/event-helpers";
import patchAppointment from "@/utils/api/appointments/patch-appointment";
import CalendarIcon from "@/assets/icons/calendar-add-icon.svg";
import ClockIcon from "@/assets/icons/clock-icon.svg";
import MenuIcon from "@/assets/icons/menu-icon.svg";
import PhoneIcon from "@/assets/icons/phone-icon.svg";
import NotesIcon from "@/assets/icons/notes-icon.svg";

const { BREAK } = EEventStatus;
const { SECONDARY, DEFAULT, PRIMARY } = ETextColor;
const { primary, white, textSecondary } = colors;

interface Props {
  showUnseenEvent?: boolean;
  event: ITimeSlot;
  setSelectedPreviewNotesAppointment: (appointment: IAppointment) => void;
  setSelectedEventMenu: Dispatch<
    SetStateAction<
      | {
          event: ITimeSlot;
          isSmall: boolean;
        }
      | undefined
    >
  >;
}

const CalendarEvent = ({
  event,
  setSelectedPreviewNotesAppointment,
  setSelectedEventMenu,
  showUnseenEvent,
}: Props) => {
  const { status, appointment, start_time } = event;
  const { top, height, label, timeRange, isSmall } = getEventData(event);
  const { note: appointmentNote, is_seen, contact } = appointment ?? {};
  const { user, comment: userNote, name } = contact ?? {};
  const { phone } = user ?? {};

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const viewRef = useRef<View>(null);
  const { height: windowHeight } = useWindowDimensions();

  const [isNew, setIsNew] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState(false);

  const currentTime = new Date();
  const eventStartTime = new Date(start_time);
  const hasPassed = eventStartTime < currentTime;

  useEffect(() => {
    appointment && setIsNew(hasPassed ? false : !is_seen);
  }, [is_seen, hasPassed]);

  useEffect(() => {
    const checkVisibility = () => {
      if (viewRef.current) {
        viewRef.current.measureInWindow((x, y, width, itemHeight) => {
          const fullyVisible = y >= 0 && y + itemHeight <= windowHeight;
          setIsVisible(fullyVisible);
        });
      }
    };

    const interval = setInterval(checkVisibility, 500);
    checkVisibility();

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (appointment && isNew && isVisible) {
      timeoutRef.current = setTimeout(() => {
        setIsNew(false);
        patchAppointment(appointment.id, { is_seen: true });
      }, 2000);
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [isNew, isVisible]);

  const isBooked = !!appointment;
  const isBreak = !isBooked && status === BREAK;

  const onMenuPress = () => {
    setSelectedEventMenu({ event, isSmall });
  };

  const onPhonePress = () => {
    phone && callPhone(phone);
  };

  const onNotesPress = () => {
    appointment && setSelectedPreviewNotesAppointment(appointment);
  };

  const iconButtons = [
    ...(hasPassed ? [] : [{ icon: MenuIcon, onPress: onMenuPress }]),
    ...(user && !isSmall
      ? [
          { icon: PhoneIcon, onPress: onPhonePress },
          ...(userNote || appointmentNote
            ? [{ icon: NotesIcon, onPress: onNotesPress }]
            : []),
        ]
      : []),
  ];

  return (
    <>
      {showUnseenEvent && (
        <View
          className={clsx(
            "absolute left-0 rounded-2xl bg-primary justify-center p-2 transition-all w-full",
            isNew ? "translate-x-10" : "translate-x-0",
          )}
          style={{ top, height, ...shadows.shadowMd }}
        >
          <CalendarIcon color={white} />
        </View>
      )}
      <View
        ref={viewRef}
        className={clsx(
          "flex-row justify-between absolute left-0 right-0 p-1.5 transition-all",
          isBooked && "bg-white",
          isBreak && "bg-grayBackground",
          isNew ? "border-2 border-primary rounded-2xl" : "rounded-lg",
          isSmall && "items-center",
        )}
        style={{ top, height }}
      >
        <View className={"flex-row h-full gap-2"}>
          {!isNew && (
            <View
              className={clsx(
                "h-full w-1 rounded-full",
                isBooked ? "bg-primary" : "bg-textSecondary",
              )}
            />
          )}
          <View className={"gap-2"}>
            <Text
              text={label || ""}
              bold
              color={isBreak ? SECONDARY : isNew ? PRIMARY : DEFAULT}
              size={clsx(isSmall && "text-xs")}
            />
            <View className={clsx("gap-1", isSmall && "flex-row gap-2")}>
              <View className={"flex-row items-center gap-1"}>
                <ClockIcon color={textSecondary} />
                <Text
                  text={timeRange}
                  size={clsx(isSmall ? "text-xs" : "text-sm")}
                  color={SECONDARY}
                />
              </View>
              {user && (name || user.name) && (
                <View className={"flex-row items-center gap-1"}>
                  <Avatar user={user} />
                  <Text
                    text={name || user.name}
                    size={clsx(isSmall ? "text-xs" : "text-sm")}
                    color={PRIMARY}
                  />
                </View>
              )}
            </View>
          </View>
        </View>
        {!isNew && (
          <View className={"flex-row gap-2 items-start"}>
            {iconButtons.map(({ icon, onPress }, index) => (
              <IconButton
                key={index}
                Icon={icon}
                onPress={onPress}
                bgColor={isBreak ? "bg-background" : "bg-grayBackground"}
                color={primary}
                className="w-8 h-8"
              />
            ))}
          </View>
        )}
      </View>
    </>
  );
};

export default CalendarEvent;
