import { Image, Pressable } from "react-native";
import UserIcon from "@/assets/icons/user-icon.svg";
import { IClient } from "@/shared/types";
import clsx from "clsx";

interface Props {
  user?: IClient;
  className?: string;
}

const Avatar = ({ user, className }: Props) => {
  const url = user?.profile?.url;

  return (
    <Pressable
      className={clsx(
        "flex items-center justify-center rounded-full border-[1px] border-solid border-primary w-[16px] h-[16px] overflow-hidden",
        className,
      )}
    >
      {url ? (
        <Image
          source={{ uri: url }}
          className={"w-full h-full rounded-full"}
          resizeMode={"cover"}
        />
      ) : (
        <UserIcon width={"100%"} height={"100%"} />
      )}
    </Pressable>
  );
};

export default Avatar;
