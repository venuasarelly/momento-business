import { useEffect, useState } from "react";
import { SectionList, View } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback } from "react";
import { Text } from "@/styles/text.component";
import EmptyState from "@/styles/empty-state.component";
import getAppoitments from "@/utils/api/appointments/get-appointments";
import { IAppointment } from "@/shared/types";
import { IContact } from "@/shared/models";
import { ESessionTypes } from "@/shared/requests";
import AppointmentCard from "./appointment-card.component";
import constants from "../constants";

const { upcomingAppointmentsTitle, pastAppointmentsTitle, appointmentsTitle } =
  constants;
const { CURRENT, PAST } = ESessionTypes;

interface ClientsSectionData {
  title: string;
  data: IAppointment[];
  isUpcoming: boolean;
}

interface Props {
  contact: IContact;
}
const ClientAppointmentList = ({ contact }: Props) => {
  const [appointments, setAppointments] = useState<ClientsSectionData[]>();

  const fetchData = useCallback(async () => {
    const id = contact.user.id;
    const current = await getAppoitments({
      user_id: id,
      sessions_type: CURRENT,
    });
    const past = await getAppoitments({
      user_id: id,
      sessions_type: PAST,
    });
    setAppointments([
      ...(current.length
        ? [
            {
              title: upcomingAppointmentsTitle,
              data: current,
              isUpcoming: true,
            },
          ]
        : []),
      ...(past.length
        ? [
            {
              title: pastAppointmentsTitle,
              data: past,
              isUpcoming: false,
            },
          ]
        : []),
    ]);
  }, [contact.user.id]);

  useFocusEffect(
    useCallback(() => {
      fetchData();
    }, [fetchData])
  );

  return (
    <View className={"flex-1 p-4"}>
      {!!appointments?.length ? (
        <SectionList
          sections={appointments}
          contentContainerClassName={"gap-4"}
          renderItem={({ item, section }) => (
            <AppointmentCard
              appointment={item}
              isUpcoming={section.isUpcoming}
              refetchAppointments={fetchData}
            />
          )}
          renderSectionHeader={({ section: { title } }) => (
            <View className={"bg-background p-2"}>
              <Text text={title} bold size={"text-lg"} />
            </View>
          )}
        />
      ) : (
        <EmptyState title={appointmentsTitle} isLoading={!appointments} />
      )}
    </View>
  );
};

export default ClientAppointmentList;
