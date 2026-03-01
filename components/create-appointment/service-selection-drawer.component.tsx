import { useEffect, useMemo, useState } from "react";
import { ItemType } from "react-native-wheel-picker-expo/lib/typescript/types";
import SingleWheelDrawer from "@/styles/single-wheel-drawer.component";
import { IService } from "@/shared/types";
import getServices from "@/utils/api/services/get-services";

interface Props {
  open: boolean;
  onClose: () => void;
  setSelectedService: (selectedService: IService) => void;
  selectedService?: IService;
  services?: IService[];
}

const ServiceSelectionDrawer = ({
  open,
  onClose,
  selectedService,
  setSelectedService,
  services: propServices,
}: Props) => {
  const [services, setServices] = useState<IService[]>();

  useEffect(() => {
    if (propServices) {
      setServices(propServices);
    } else {
      getServices().then(setServices);
    }
  }, [propServices]);

  const onSave = (currentItem: ItemType) => {
    const service = services?.find(
      (service) => service.id === currentItem.value,
    );
    service && setSelectedService(service);
    onClose();
  };

  const items = useMemo(() => {
    return services?.map((service) => {
      return { label: service.name, value: service.id };
    });
  }, [services]);

  const selectedItem = useMemo(() => {
    return selectedService
      ? { label: selectedService.name, value: selectedService.id }
      : undefined;
  }, [selectedService]);

  return (
    <SingleWheelDrawer
      open={open}
      onClose={onClose}
      items={items}
      selectedItem={selectedItem}
      setSelectedItem={onSave}
    />
  );
};

export default ServiceSelectionDrawer;
