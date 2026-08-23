import React from "react";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { options } from "@/lib/data";
const DateTimeFilter = ({ dateQuery, setDateQuery }) => {
  // Cho phép chọn phạm vi ngày tạo nhiệm vụ cần hiển thị.
  const selectedOption = options.find((option) => option.value === dateQuery);
  return (
    <Combobox
      items={options}
      value={selectedOption}
      itemToStringValue={(item) => item?.label || ""}
      onValueChange={(option) => setDateQuery(option?.value || "all")}
    >
      <ComboboxInput
        aria-label="Lọc theo thời gian"
        placeholder={selectedOption?.label || options[0].label}
      />
      <ComboboxContent>
        <ComboboxEmpty>Không tìm thấy lựa chọn.</ComboboxEmpty>
        <ComboboxList>
          {(item) => (
            <ComboboxItem key={item.value} value={item}>
              {item.label} 
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
};

export default DateTimeFilter;
