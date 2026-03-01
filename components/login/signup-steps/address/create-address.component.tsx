import { useEffect, useMemo, useState } from "react";
import { Keyboard, View } from "react-native";
import { SelectList } from "react-native-dropdown-select-list";
import tw from "tailwind-react-native-classnames";
import clsx from "clsx";
import { IAddress } from "@/shared/types";
import InputField from "@/styles/input-fields/input-field.component";
import Button, { EButtonType } from "@/styles/buttons/button.component";
import colors from "@/styles/theme/colors";
import debounce from "@/utils/debounce";
import suggestAddresses, {
  ISuggestion,
} from "@/utils/api/mapbox/suggest-addresses";
import retrieveAddress from "@/utils/api/mapbox/retrieve-address";
import constants from "./address.constants";
import AddressSuggestion from "./address-suggestion.component";

const { streetAndBuilding, addAddress } = constants;

interface Props {
  address?: IAddress;
  onSave: (address: IAddress) => void;
}

const CreateAddress = ({ address, onSave }: Props) => {
  const { white } = colors;
  const { address: addressDetails } = address ?? {};
  const [addressRequest, setAddressRequest] = useState(
    address && Object.keys(address ?? {}).length ? address : ({} as IAddress),
  );
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<ISuggestion[]>([]);
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);
  const [selectedMapboxId, setSelectedMapboxId] = useState("");

  const onUpdateField = (value: string) => {
    setAddressRequest({
      ...addressRequest,
      address: value,
    });
    getSuggestions(value);
  };

  const getSuggestions = useMemo(
    () =>
      debounce(async (q: string) => {
        suggestAddresses(q).then(({ data: { suggestions } }) => {
          setSuggestions(suggestions);
        });
      }),
    [setSuggestions],
  );

  const setMapboxSelected = (id: string) => {
    Keyboard.dismiss();
    setSelectedMapboxId(id);
  };

  const onSelectAddress = (id: string) => {
    retrieveAddress(id).then(({ data: { features: retrievedAddress } }) => {
      const {
        properties: { full_address, name, context },
        geometry: { coordinates },
      } = retrievedAddress[0];
      const address = full_address ?? `${name}, ${context.place.name}`;
      setAddressRequest({
        ...addressRequest,
        address: address,
        longitude: coordinates[0].toString(),
        latitude: coordinates[1].toString(),
      });
      setIsDropdownVisible(false);
    });
  };

  useEffect(() => {
    selectedMapboxId && onSelectAddress(selectedMapboxId);
  }, [selectedMapboxId]);

  useEffect(() => {
    !!suggestions?.length && setIsDropdownVisible(true);
  }, [suggestions]);

  const onSaveAddress = () => {
    setLoading(true);
    onSave(addressRequest);
    setLoading(false);
  };

  const displaySuggestions = suggestions.map((suggestion) => ({
    address: suggestion.full_address,
    key: suggestion.mapbox_id,
    value: <AddressSuggestion suggestion={suggestion} />,
  }));

  const saveDisabled =
    !addressRequest.address ||
    !addressRequest.latitude ||
    !addressRequest.longitude;

  const showDropdown = isDropdownVisible;

  return (
    <View className={"flex gap-4 w-full mb-96 py-4"}>
      <InputField
        label={streetAndBuilding}
        placeholder={streetAndBuilding}
        onChange={onUpdateField}
        value={addressRequest.address ?? addressDetails ?? ""}
        isFocused
      />
      <View className={clsx(!showDropdown && "hidden")}>
        <SelectList
          data={displaySuggestions}
          setSelected={setMapboxSelected}
          search={false}
          fontFamily={"assistant"}
          dropdownStyles={tw.style(
            `border-0 absolute z-10 w-full -top-4 py-1`,
            {
              backgroundColor: white,
            },
          )}
          save={"key"}
          boxStyles={{ height: 0, padding: 0, borderWidth: 0 }}
          inputStyles={{ height: 0, padding: 0, borderWidth: 0 }}
          dropdownShown={showDropdown}
          arrowicon={<></>}
        />
      </View>
      <Button
        label={addAddress}
        onPress={onSaveAddress}
        type={EButtonType.PRIMARY}
        loading={loading}
        disabled={saveDisabled}
      />
    </View>
  );
};

export default CreateAddress;
