import StarIcon from "@/assets/icons/star-icon.svg";
import Tag from "./tag.component";
import { Text } from "../text.component";

interface Props {
  rate: number;
}

const RatingTag = ({ rate }: Props) => {
  return rate > 0 ? (
    <Tag>
      <StarIcon />
      <Text text={rate.toString()} bold className={"text-xs"} />
    </Tag>
  ) : (
    <></>
  );
};

export default RatingTag;
