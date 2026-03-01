import { IServiceFull, IServiceRequest } from "@/shared/types";
import constants from "../../login.constants";

const { durationHours, durationMinutes } = constants;

const getDurationDisplay = (time: number) => {
  const hours = time
    ? durationHours.find((item) => time - (time % 60) === item.value)?.label
    : "";
  const minutes = time
    ? durationMinutes.find((item) => time % 60 === item.value)?.label
    : "";
  return [hours, minutes]
    .filter((item) => item !== "" && item !== "0" && item !== "-")
    .join(" ו- ");
};

const prepareServices = (requestBody: IServiceFull[]) => {
  return requestBody.map((item) => {
    if ((item as IServiceRequest)._destroy && isNaN(item.id)) return;

    const newItem = { ...item };
    if (!(item as IServiceRequest).category_id) {
      (newItem as IServiceRequest).category_id = item.category.id;
    }
    newItem.price = parseInt(item.price.toString());
    //@ts-ignore
    delete newItem.category;
    //@ts-ignore
    isNaN(newItem.id) && delete newItem.id;
    for (const [key, value] of Object.entries(item)) {
      !value && delete newItem[key as keyof typeof newItem];
    }

    return newItem;
  }) as IServiceRequest[];
};

export { getDurationDisplay, prepareServices };
