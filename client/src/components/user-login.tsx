import { useState } from "react";
import { X, Home, ChevronDown, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HOUSES } from "@shared/schema";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

interface UserLoginProps {
  onLogin: (house: string) => void;
  onCancel: () => void;
}

export function UserLogin({ onLogin, onCancel }: UserLoginProps) {
  const [open, setOpen] = useState(false);
  const [selectedHouse, setSelectedHouse] = useState<string>("");

  const handleContinue = () => {
    if (selectedHouse) {
      onLogin(selectedHouse);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-6">
      <div className="bg-card w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="p-6 pb-4">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                <Home className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h2 className="font-bold text-lg text-foreground">Resident Login</h2>
                <p className="text-xs text-muted-foreground">Select your house number</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onCancel}
              data-testid="button-close-user-login"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground">
                House Number
              </label>
              <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className="w-full justify-between h-12 rounded-xl text-left font-normal"
                    data-testid="button-select-house"
                  >
                    {selectedHouse ? selectedHouse : "Select your house..."}
                    <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[calc(100vw-3rem)] max-w-[21rem] p-0" align="start">
                  <Command>
                    <CommandInput placeholder="Search house number..." data-testid="input-search-house" />
                    <CommandList>
                      <CommandEmpty>No house found.</CommandEmpty>
                      <CommandGroup className="max-h-60 overflow-auto">
                        {HOUSES.map((house) => (
                          <CommandItem
                            key={house}
                            value={house}
                            onSelect={() => {
                              setSelectedHouse(house);
                              setOpen(false);
                            }}
                            data-testid={`option-house-${house.replace(/\s+/g, '-').toLowerCase()}`}
                          >
                            <Check
                              className={cn(
                                "mr-2 h-4 w-4",
                                selectedHouse === house ? "opacity-100" : "opacity-0"
                              )}
                            />
                            {house}
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>
            </div>

            <Button
              className="w-full h-12 rounded-xl font-semibold"
              disabled={!selectedHouse}
              onClick={handleContinue}
              data-testid="button-continue-login"
            >
              Continue
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
