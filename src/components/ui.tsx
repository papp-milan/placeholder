import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import * as AvatarPrimitive from "@radix-ui/react-avatar";
import * as ProgressPrimitive from "@radix-ui/react-progress";
import * as SelectPrimitive from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonStyles = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-45 active:scale-[.98]", {
  variants: { variant: { default:"bg-primary text-primary-foreground shadow-sm hover:brightness-110", secondary:"bg-secondary text-secondary-foreground hover:bg-secondary/80", outline:"border border-border bg-transparent text-foreground hover:bg-accent", ghost:"text-muted-foreground hover:bg-accent hover:text-foreground", destructive:"bg-destructive text-white hover:brightness-110" }, size: { default:"h-10 px-5", sm:"h-8 px-3 text-xs", lg:"h-12 px-7 text-base", icon:"size-10" } },
  defaultVariants: { variant:"default", size:"default" }
});
type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonStyles> & { asChild?: boolean };
const Button = React.forwardRef<HTMLButtonElement,ButtonProps>(({className,variant,size,asChild,...props},ref) => { const C = asChild ? Slot : "button"; return <C ref={ref} className={cn(buttonStyles({variant,size,className}))} {...props}/>; });
Button.displayName = "Button";

const Card = ({className,...props}:React.HTMLAttributes<HTMLDivElement>) => <div className={cn("rounded-2xl border border-border bg-card text-card-foreground shadow-sm",className)} {...props}/>;
const CardHeader = ({className,...props}:React.HTMLAttributes<HTMLDivElement>) => <div className={cn("flex flex-col gap-1.5 p-5",className)} {...props}/>;
const CardTitle = ({className,...props}:React.HTMLAttributes<HTMLHeadingElement>) => <h3 className={cn("font-display text-base font-semibold tracking-tight",className)} {...props}/>;
const CardDescription = ({className,...props}:React.HTMLAttributes<HTMLParagraphElement>) => <p className={cn("text-sm leading-relaxed text-muted-foreground",className)} {...props}/>;
const CardContent = ({className,...props}:React.HTMLAttributes<HTMLDivElement>) => <div className={cn("px-5 pb-5",className)} {...props}/>;
const badgeStyles = cva("inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold tracking-wide", {variants:{variant:{default:"border-primary/20 bg-primary/10 text-primary",secondary:"border-border bg-secondary text-secondary-foreground",outline:"border-border text-muted-foreground",success:"border-emerald-400/20 bg-emerald-400/10 text-emerald-300",warning:"border-amber-400/20 bg-amber-400/10 text-amber-300"}},defaultVariants:{variant:"default"}});
const Badge = ({className,variant,...props}:React.HTMLAttributes<HTMLDivElement>&VariantProps<typeof badgeStyles>) => <div className={cn(badgeStyles({variant}),className)} {...props}/>;
const Input = React.forwardRef<HTMLInputElement,React.ComponentProps<"input">>(({className,...props},ref) => <input ref={ref} className={cn("flex h-10 w-full rounded-xl border border-input bg-background px-3.5 py-2 text-sm outline-none transition placeholder:text-muted-foreground/65 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/15",className)} {...props}/>);
Input.displayName = "Input";
const Textarea = React.forwardRef<HTMLTextAreaElement,React.ComponentProps<"textarea">>(({className,...props},ref) => <textarea ref={ref} className={cn("flex min-h-24 w-full rounded-xl border border-input bg-background px-3.5 py-3 text-sm outline-none transition placeholder:text-muted-foreground/65 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/15",className)} {...props}/>);
Textarea.displayName = "Textarea";
const Separator = ({className,...props}:React.ComponentProps<typeof import("@radix-ui/react-separator").Root>) => <div role="separator" className={cn("h-px w-full shrink-0 bg-border",className)} {...props}/>;
const Switch = ({className,...props}:React.ComponentProps<typeof SwitchPrimitive.Root>) => <SwitchPrimitive.Root className={cn("peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=checked]:bg-primary",className)} {...props}><SwitchPrimitive.Thumb className="pointer-events-none block size-5 rounded-full bg-white shadow-lg transition-transform data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0"/></SwitchPrimitive.Root>;
const Checkbox = ({className,...props}:React.ComponentProps<typeof CheckboxPrimitive.Root>) => <CheckboxPrimitive.Root className={cn("peer size-5 shrink-0 rounded-md border border-input bg-background shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground",className)} {...props}><CheckboxPrimitive.Indicator className="flex items-center justify-center text-current"><Check className="size-3.5"/></CheckboxPrimitive.Indicator></CheckboxPrimitive.Root>;
const Tabs = TabsPrimitive.Root;
const TabsList = ({className,...props}:React.ComponentProps<typeof TabsPrimitive.List>) => <TabsPrimitive.List className={cn("inline-flex h-10 items-center gap-1 rounded-full bg-muted p-1 text-muted-foreground",className)} {...props}/>;
const TabsTrigger = ({className,...props}:React.ComponentProps<typeof TabsPrimitive.Trigger>) => <TabsPrimitive.Trigger className={cn("inline-flex items-center justify-center rounded-full px-3.5 py-2 text-xs font-semibold transition outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-sm",className)} {...props}/>;
const TabsContent = ({className,...props}:React.ComponentProps<typeof TabsPrimitive.Content>) => <TabsPrimitive.Content className={cn("mt-5 outline-none",className)} {...props}/>;
const Avatar = ({className,...props}:React.ComponentProps<typeof AvatarPrimitive.Root>) => <AvatarPrimitive.Root className={cn("relative flex size-9 shrink-0 overflow-hidden rounded-full",className)} {...props}/>;
const AvatarFallback = ({className,...props}:React.ComponentProps<typeof AvatarPrimitive.Fallback>) => <AvatarPrimitive.Fallback className={cn("flex size-full items-center justify-center rounded-full bg-secondary text-xs font-semibold",className)} {...props}/>;
const Progress = ({className,value=0,...props}:React.ComponentProps<typeof ProgressPrimitive.Root>) => <ProgressPrimitive.Root className={cn("relative h-2 w-full overflow-hidden rounded-full bg-secondary",className)} {...props}><ProgressPrimitive.Indicator className="h-full w-full flex-1 bg-primary transition-all" style={{transform:`translateX(-${100-value}%)`}}/></ProgressPrimitive.Root>;
const Select = SelectPrimitive.Root;
const SelectValue = SelectPrimitive.Value;
const SelectTrigger = ({className,children,...props}:React.ComponentProps<typeof SelectPrimitive.Trigger>) => <SelectPrimitive.Trigger className={cn("flex h-10 w-full items-center justify-between rounded-xl border border-input bg-background px-3.5 text-sm shadow-sm outline-none focus:ring-2 focus:ring-primary/15",className)} {...props}>{children}<SelectPrimitive.Icon><ChevronDown className="size-4 text-muted-foreground"/></SelectPrimitive.Icon></SelectPrimitive.Trigger>;
const SelectContent = ({className,children,...props}:React.ComponentProps<typeof SelectPrimitive.Content>) => <SelectPrimitive.Portal><SelectPrimitive.Content position="popper" className={cn("z-50 max-h-80 min-w-32 overflow-hidden rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-xl",className)} {...props}><SelectPrimitive.Viewport>{children}</SelectPrimitive.Viewport></SelectPrimitive.Content></SelectPrimitive.Portal>;
const SelectItem = ({className,children,...props}:React.ComponentProps<typeof SelectPrimitive.Item>) => <SelectPrimitive.Item className={cn("relative flex w-full cursor-default select-none items-center rounded-lg py-2 pl-8 pr-2 text-sm outline-none focus:bg-accent data-[disabled]:opacity-50",className)} {...props}><span className="absolute left-2"><SelectPrimitive.ItemIndicator><Check className="size-4"/></SelectPrimitive.ItemIndicator></span><SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText></SelectPrimitive.Item>;

export { Button, Card, CardHeader, CardTitle, CardDescription, CardContent, Badge, Input, Textarea, Separator, Switch, Checkbox, Tabs, TabsList, TabsTrigger, TabsContent, Avatar, AvatarFallback, Progress, Select, SelectValue, SelectTrigger, SelectContent, SelectItem };