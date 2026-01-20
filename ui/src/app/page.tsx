"use client";
import { DateRangePicker } from "@/components/ui/DateRangePicker";
import { Button } from "@/components/ui/Button";
import { Select, SelectItem } from "@/components/ui/Select";
import Image from "next/image";
import { useState } from "react";
import { Calendar } from "react-aria-components";
import { RangeCalendar } from "@/components/ui/RangeCalender";

export default function Home() {
  const [pending, setPending] = useState(false);
  return (
    <>
      <div className="container mx-auto mt-20 p-2">
        <DateRangePicker
          className={"w-68"}
          onChange={(e) => {
            alert(e?.start);
          }}
          aria-label="special-offer"
        />
        <RangeCalendar
          onChange={(e) => {
            alert(`Start${e.start} End ${e.end}`);
          }}
        />
        {/* <DateRangePicker label="Date" className={"w-96"} /> */}
        <Button
          className={"mt-2 cursor-pointer text-lg h-10"}
          isPending={pending}
          onClick={() => {
            setPending(true);
            setTimeout(() => {
              setPending(false);
            }, 3000);
          }}
        >
          Login
        </Button>
      </div>
    </>
  );
}
