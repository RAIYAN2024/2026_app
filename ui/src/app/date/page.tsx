"use client";

import {
  DateRangePicker,
  Label,
  Group,
  Popover,
  RangeCalendar,
  CalendarGrid,
  CalendarCell,
  DateInput,
  DateSegment,
  Button,
  Heading,
} from "react-aria-components";
import { ChevronLeft, ChevronRight, Calendar as CalIcon } from "lucide-react";

export default function MobileDateRangePicker() {
  return (
    <DateRangePicker className="w-full">
      <Label className="mb-1 block text-sm font-medium text-gray-700">
        Select date range
      </Label>

      {/* ✅ REQUIRED INPUTS */}
      <Group className="flex items-center justify-between rounded-lg border px-4 py-3 focus-within:ring-2 focus-within:ring-orange-500">
        <DateInput slot="start" className="flex gap-1 text-gray-700">
          {(segment) => <DateSegment segment={segment} className="px-0.5" />}
        </DateInput>

        <span className="text-gray-400">–</span>

        <DateInput slot="end" className="flex gap-1 text-gray-700">
          {(segment) => <DateSegment segment={segment} className="px-0.5" />}
        </DateInput>

        <CalIcon size={18} className="ml-2 text-gray-500" />
      </Group>

      {/* ✅ Calendar */}
      <Popover
        placement="bottom"
        className="fixed inset-x-0 bottom-0 z-50 rounded-t-2xl bg-white shadow-xl"
      >
        <RangeCalendar className="p-4">
          <div className="flex items-center justify-between mb-3">
            <Button slot="previous">
              <ChevronLeft />
            </Button>
            <Heading />
            <Button slot="next">
              <ChevronRight />
            </Button>
          </div>

          <CalendarGrid className="grid grid-cols-7 gap-1 text-center">
            {(date) => (
              <CalendarCell
                date={date}
                className="h-11 w-11 rounded-full text-sm cursor-pointer data-[selected]:bg-orange-500 data-[range-selection]:bg-orange-100"
              />
            )}
          </CalendarGrid>
        </RangeCalendar>
      </Popover>
    </DateRangePicker>
  );
}
