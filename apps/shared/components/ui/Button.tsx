import React from 'react';
import { Pressable, Text, type PressableProps } from 'react-native';
import { cn } from '../../lib/utils'; 

interface ButtonProps extends PressableProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'danger';
  className?: string;
}

export function Button({ 
  children, 
  variant = 'primary', 
  className,
  ...props 
}: ButtonProps) {
  
  const baseClasses = "flex flex-row items-center justify-center rounded-xl px-4 py-3 active:opacity-70";
  
  const variantClasses = {
    primary: "bg-blue-500",
    secondary: "bg-gray-200",
    danger: "bg-red-500"
  };

  const textClasses = {
    primary: "text-white font-bold",
    secondary: "text-gray-900 font-bold",
    danger: "text-white font-bold"
  };

  return (
    <Pressable 
      className={cn(baseClasses, variantClasses[variant], className)}
      {...props}
    >
      <Text className={textClasses[variant]}>
        {children}
      </Text>
    </Pressable>
  );
}
