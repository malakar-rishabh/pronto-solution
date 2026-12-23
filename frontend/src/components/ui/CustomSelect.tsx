
"use client";

import * as Select from "@radix-ui/react-select";
import {
  Check,
  ChevronDown,
  ChevronUp,
  type LucideIcon,
} from "lucide-react";

import styles from "./CustomSelect.module.css";

interface Option {
  label: string;
  value: string;
  icon?: LucideIcon;
}

interface CustomSelectProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Option[];
  icon?: LucideIcon;
  id?: string;
}

export default function CustomSelect({
  label,
  value,
  onChange,
  options,
  icon: Icon,
  id,
}: CustomSelectProps) {
  return (
    <Select.Root
      value={value}
      onValueChange={onChange}
    >
      <Select.Trigger
        id={id}
        className={styles.selectTrigger}
        aria-label={label}
      >
        {Icon && (
          <Icon className={styles.selectIcon} />
        )}

        <span className={styles.selectValue}>
          <Select.Value placeholder="Select option" />
        </span>

        <Select.Icon asChild>
          <ChevronDown className={styles.selectArrow} />
        </Select.Icon>
      </Select.Trigger>

      <Select.Portal>
        <Select.Content
          className={styles.selectContent}
          position="popper"
          side="bottom"
          align="start"
          sideOffset={8}
          collisionPadding={12}
        >
          <Select.ScrollUpButton
            className={styles.scrollButton}
          >
            <ChevronUp size={16} />
          </Select.ScrollUpButton>

          <Select.Viewport
            className={styles.selectViewport}
          >
            {options.map((option) => {
              const OptionIcon = option.icon;

              return (
                <Select.Item
                  key={option.value}
                  value={option.value}
                  className={styles.selectItem}
                >
                  {OptionIcon && (
                    <OptionIcon
                      className={styles.optionIcon}
                    />
                  )}

                  <Select.ItemText>
                    {option.label}
                  </Select.ItemText>

                  <Select.ItemIndicator
                    className={styles.selectCheck}
                  >
                    <Check size={17} />
                  </Select.ItemIndicator>
                </Select.Item>
              );
            })}
          </Select.Viewport>

          <Select.ScrollDownButton
            className={styles.scrollButton}
          >
            <ChevronDown size={16} />
          </Select.ScrollDownButton>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}
