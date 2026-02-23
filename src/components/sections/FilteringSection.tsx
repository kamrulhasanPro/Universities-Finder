import FilterForm from "../forms/FilterForm";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { HiMiniAdjustmentsHorizontal } from "react-icons/hi2";
import { FaFilter } from "react-icons/fa6";

export function FilteringSection() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <div
          className="p-1 hover:bg-gray-300 rounded-full cursor-pointer transition"
          title="filtering modal"
        >
          <HiMiniAdjustmentsHorizontal />
        </div>
      </DialogTrigger>

      <DialogContent className="md:max-w-2xl bg-background">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <div className="p-2 bg-primary text-white rounded-full">
              <FaFilter />
            </div>
            <span>Filter Universities</span>
          </DialogTitle>
        </DialogHeader>

        {/* form */}
        <FilterForm />
      </DialogContent>
    </Dialog>
  );
}
