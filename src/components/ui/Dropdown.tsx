import React, { Fragment, ReactNode } from 'react';
import { Menu, Transition } from '@headlessui/react';
import { ChevronDown, Check } from 'lucide-react';
import { cn } from '../../utils/cn';
import { Button, ButtonProps } from './button';

export interface DropdownItem {
  label: string | ReactNode;
  value: string;
  icon?: ReactNode;
  disabled?: boolean;
  destructive?: boolean;
  onClick?: () => void;
}

export interface DropdownProps {
  trigger?: ReactNode;
  triggerProps?: ButtonProps;
  items: DropdownItem[];
  onSelect?: (value: string) => void;
  placement?: 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end';
  className?: string;
  menuClassName?: string;
  disabled?: boolean;
}

export function Dropdown({
  trigger,
  triggerProps,
  items,
  onSelect,
  placement = 'bottom-start',
  className,
  menuClassName,
  disabled,
}: DropdownProps) {
  const placementClasses = {
    'bottom-start': 'origin-top-left left-0 mt-2',
    'bottom-end': 'origin-top-right right-0 mt-2',
    'top-start': 'origin-bottom-left left-0 mb-2',
    'top-end': 'origin-bottom-right right-0 mb-2',
  };

  return (
    <Menu as="div" className={cn("relative inline-block text-left", className)}>
      <Menu.Button as={Fragment}>
        {trigger || (
          <Button
            variant="outline"
            disabled={disabled}
            {...triggerProps}
            className={cn("justify-between", triggerProps?.className)}
          >
            <span>Select option</span>
            <ChevronDown className="ml-2 h-4 w-4" />
          </Button>
        )}
      </Menu.Button>

      <Transition
        as={Fragment}
        enter="transition ease-out duration-100"
        enterFrom="transform opacity-0 scale-95"
        enterTo="transform opacity-100 scale-100"
        leave="transition ease-in duration-75"
        leaveFrom="transform opacity-100 scale-100"
        leaveTo="transform opacity-0 scale-95"
      >
        <Menu.Items
          className={cn(
            "absolute z-50 w-56 rounded-md border border-gray-200 bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none dark:border-gray-700 dark:bg-gray-800",
            placementClasses[placement],
            menuClassName
          )}
        >
          <div className="py-1">
            {items.map((item, index) => (
              <Menu.Item key={item.value || index} disabled={item.disabled}>
                {({ active }) => (
                  <button
                    type="button"
                    className={cn(
                      "group flex w-full items-center px-4 py-2 text-sm transition-colors",
                      active && !item.destructive && "bg-gray-100 text-gray-900 dark:bg-gray-700 dark:text-white",
                      active && item.destructive && "bg-red-50 text-red-900 dark:bg-red-900/20 dark:text-red-100",
                      !active && !item.destructive && "text-gray-700 dark:text-gray-300",
                      !active && item.destructive && "text-red-600 dark:text-red-400",
                      item.disabled && "cursor-not-allowed opacity-50"
                    )}
                    onClick={() => {
                      if (!item.disabled) {
                        item.onClick?.();
                        onSelect?.(item.value);
                      }
                    }}
                  >
                    {item.icon && (
                      <span className="mr-3 flex h-4 w-4 items-center justify-center">
                        {item.icon}
                      </span>
                    )}
                    <span className="flex-1 text-left">{item.label}</span>
                  </button>
                )}
              </Menu.Item>
            ))}
          </div>
        </Menu.Items>
      </Transition>
    </Menu>
  );
}

// Select Dropdown with selected value display
export interface SelectDropdownProps extends Omit<DropdownProps, 'trigger'> {
  value?: string;
  placeholder?: string;
  triggerProps?: ButtonProps;
}

export function SelectDropdown({
  value,
  placeholder = "Select an option",
  items,
  onSelect,
  triggerProps,
  ...props
}: SelectDropdownProps) {
  const selectedItem = items.find(item => item.value === value);

  return (
    <Dropdown
      trigger={
        <Button
          variant="outline"
          {...triggerProps}
          className={cn("justify-between", triggerProps?.className)}
        >
          <span className="flex items-center">
            {selectedItem?.icon && (
              <span className="mr-2 flex h-4 w-4 items-center justify-center">
                {selectedItem.icon}
              </span>
            )}
            {selectedItem?.label || placeholder}
          </span>
          <ChevronDown className="ml-2 h-4 w-4" />
        </Button>
      }
      items={items.map(item => ({
        ...item,
        label: (
          <div className="flex items-center justify-between w-full">
            <span className="flex items-center">
              {item.icon && (
                <span className="mr-2 flex h-4 w-4 items-center justify-center">
                  {item.icon}
                </span>
              )}
              {item.label}
            </span>
            {item.value === value && (
              <Check className="h-4 w-4" />
            )}
          </div>
        ),
      }))}
      onSelect={onSelect}
      {...props}
    />
  );
}

// Multi-Select Dropdown
export interface MultiSelectDropdownProps extends Omit<DropdownProps, 'trigger' | 'onSelect'> {
  values?: string[];
  placeholder?: string;
  onSelectionChange?: (values: string[]) => void;
  triggerProps?: ButtonProps;
  maxDisplay?: number;
}

export function MultiSelectDropdown({
  values = [],
  placeholder = "Select options",
  items,
  onSelectionChange,
  triggerProps,
  maxDisplay = 2,
  ...props
}: MultiSelectDropdownProps) {
  const selectedItems = items.filter(item => values.includes(item.value));
  
  const handleSelect = (value: string) => {
    const newValues = values.includes(value)
      ? values.filter(v => v !== value)
      : [...values, value];
    onSelectionChange?.(newValues);
  };

  const displayText = selectedItems.length === 0 
    ? placeholder
    : selectedItems.length <= maxDisplay
    ? selectedItems.map(item => item.label).join(', ')
    : `${selectedItems.slice(0, maxDisplay).map(item => item.label).join(', ')} +${selectedItems.length - maxDisplay}`;

  return (
    <Dropdown
      trigger={
        <Button
          variant="outline"
          {...triggerProps}
          className={cn("justify-between", triggerProps?.className)}
        >
          <span className="truncate">{displayText}</span>
          <ChevronDown className="ml-2 h-4 w-4 flex-shrink-0" />
        </Button>
      }
      items={items.map(item => ({
        ...item,
        label: (
          <div className="flex items-center justify-between w-full">
            <span className="flex items-center">
              {item.icon && (
                <span className="mr-2 flex h-4 w-4 items-center justify-center">
                  {item.icon}
                </span>
              )}
              {item.label}
            </span>
            {values.includes(item.value) && (
              <Check className="h-4 w-4" />
            )}
          </div>
        ),
        onClick: () => handleSelect(item.value),
      }))}
      {...props}
    />
  );
}