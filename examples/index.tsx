"use client"

// Maps a component slug to its live demo. The demo's source file is examples/<slug>-demo.tsx.
import type * as React from "react"

import BadgeDemo from "./badge-demo"
import ButtonDemo from "./button-demo"
import CardDemo from "./card-demo"
import CheckboxDemo from "./checkbox-demo"
import DialogDemo from "./dialog-demo"
import HeatMeterDemo from "./heat-meter-demo"
import HudToastDemo from "./hud-toast-demo"
import InputDemo from "./input-demo"
import MinimapFrameDemo from "./minimap-frame-demo"
import MoneyCounterDemo from "./money-counter-demo"
import ObjectiveBannerDemo from "./objective-banner-demo"
import PauseMenuDemo from "./pause-menu-demo"
import PhonePanelDemo from "./phone-panel-demo"
import ProgressDemo from "./progress-demo"
import SliderDemo from "./slider-demo"
import SonnerDemo from "./sonner-demo"
import SwitchDemo from "./switch-demo"
import TableDemo from "./table-demo"
import TabsDemo from "./tabs-demo"
import CalendarDemo from "./calendar-demo"
import DatePickerDemo from "./date-picker-demo"
import ComboboxDemo from "./combobox-demo"
import InputOTPDemo from "./input-otp-demo"
import DataTableDemo from "./data-table-demo"
import DrawerDemo from "./drawer-demo"
import MenubarDemo from "./menubar-demo"
import NavigationMenuDemo from "./navigation-menu-demo"
import CollapsibleDemo from "./collapsible-demo"
import ScrollAreaDemo from "./scroll-area-demo"
import AspectRatioDemo from "./aspect-ratio-demo"
import EmptyDemo from "./empty-demo"
import BreadcrumbDemo from "./breadcrumb-demo"
import CommandDemo from "./command-demo"
import SeparatorDemo from "./separator-demo"
import KbdDemo from "./kbd-demo"
import ToggleDemo from "./toggle-demo"
import ToggleGroupDemo from "./toggle-group-demo"
import PopoverDemo from "./popover-demo"
import HoverCardDemo from "./hover-card-demo"
import AlertDialogDemo from "./alert-dialog-demo"
import ContextMenuDemo from "./context-menu-demo"
import SpinnerDemo from "./spinner-demo"
import LabelDemo from "./label-demo"
import TextareaDemo from "./textarea-demo"
import SelectDemo from "./select-demo"
import RadioGroupDemo from "./radio-group-demo"
import AvatarDemo from "./avatar-demo"
import TooltipDemo from "./tooltip-demo"
import DropdownMenuDemo from "./dropdown-menu-demo"
import AccordionDemo from "./accordion-demo"
import AlertDemo from "./alert-demo"
import SkeletonDemo from "./skeleton-demo"
import SheetDemo from "./sheet-demo"
import PaginationDemo from "./pagination-demo"
import SidebarDemo from "./sidebar-demo"
import FieldDemo from "./field-demo"
import ChartDemo from "./chart-demo"
import CarouselDemo from "./carousel-demo"
import ResizableDemo from "./resizable-demo"
import ButtonGroupDemo from "./button-group-demo"
import InputGroupDemo from "./input-group-demo"
import ItemDemo from "./item-demo"
import TypographyDemo from "./typography-demo"
import PricingCardDemo from "./pricing-card-demo"
import StatCardDemo from "./stat-card-demo"
import FeatureCardDemo from "./feature-card-demo"
import TestimonialDemo from "./testimonial-demo"
import TimelineDemo from "./timeline-demo"
import StepperDemo from "./stepper-demo"
import CountdownDemo from "./countdown-demo"
import RatingDemo from "./rating-demo"
import TagInputDemo from "./tag-input-demo"
import FileDropzoneDemo from "./file-dropzone-demo"
import NotificationCenterDemo from "./notification-center-demo"
import MarqueeDemo from "./marquee-demo"
import GlitchTextDemo from "./glitch-text-demo"
import HeroBannerDemo from "./hero-banner-demo"
import SpeedometerDemo from "./speedometer-demo"
import WeaponWheelDemo from "./weapon-wheel-demo"
import RadioDialDemo from "./radio-dial-demo"
import MissionCardDemo from "./mission-card-demo"
import AmmoCounterDemo from "./ammo-counter-demo"
import HitMarkerDemo from "./hit-marker-demo"
import AchievementToastDemo from "./achievement-toast-demo"
import LoadingScreenDemo from "./loading-screen-demo"
import StatSheetDemo from "./stat-sheet-demo"
import DialogueSubtitlesDemo from "./dialogue-subtitles-demo"
import InventoryGridDemo from "./inventory-grid-demo"
import WaypointPinDemo from "./waypoint-pin-demo"
import CutsceneLetterboxDemo from "./cutscene-letterbox-demo"
import VitalsDemo from "./vitals-demo"

export const examples: Record<string, React.ComponentType> = {
  badge: BadgeDemo,
  button: ButtonDemo,
  card: CardDemo,
  checkbox: CheckboxDemo,
  dialog: DialogDemo,
  "heat-meter": HeatMeterDemo,
  "hud-toast": HudToastDemo,
  input: InputDemo,
  "minimap-frame": MinimapFrameDemo,
  "money-counter": MoneyCounterDemo,
  "objective-banner": ObjectiveBannerDemo,
  "pause-menu": PauseMenuDemo,
  "phone-panel": PhonePanelDemo,
  progress: ProgressDemo,
  slider: SliderDemo,
  sonner: SonnerDemo,
  switch: SwitchDemo,
  table: TableDemo,
  tabs: TabsDemo,
  "calendar": CalendarDemo,
  "date-picker": DatePickerDemo,
  "combobox": ComboboxDemo,
  "input-otp": InputOTPDemo,
  "data-table": DataTableDemo,
  "drawer": DrawerDemo,
  "menubar": MenubarDemo,
  "navigation-menu": NavigationMenuDemo,
  "collapsible": CollapsibleDemo,
  "scroll-area": ScrollAreaDemo,
  "aspect-ratio": AspectRatioDemo,
  "empty": EmptyDemo,
  "breadcrumb": BreadcrumbDemo,
  "command": CommandDemo,
  "separator": SeparatorDemo,
  "kbd": KbdDemo,
  "toggle": ToggleDemo,
  "toggle-group": ToggleGroupDemo,
  "popover": PopoverDemo,
  "hover-card": HoverCardDemo,
  "alert-dialog": AlertDialogDemo,
  "context-menu": ContextMenuDemo,
  "spinner": SpinnerDemo,
  "label": LabelDemo,
  "textarea": TextareaDemo,
  "select": SelectDemo,
  "radio-group": RadioGroupDemo,
  "avatar": AvatarDemo,
  "tooltip": TooltipDemo,
  "dropdown-menu": DropdownMenuDemo,
  "accordion": AccordionDemo,
  "alert": AlertDemo,
  "skeleton": SkeletonDemo,
  "sheet": SheetDemo,
  "pagination": PaginationDemo,
  "sidebar": SidebarDemo,
  "field": FieldDemo,
  "chart": ChartDemo,
  "carousel": CarouselDemo,
  "resizable": ResizableDemo,
  "button-group": ButtonGroupDemo,
  "input-group": InputGroupDemo,
  "item": ItemDemo,
  "typography": TypographyDemo,
  "pricing-card": PricingCardDemo,
  "stat-card": StatCardDemo,
  "feature-card": FeatureCardDemo,
  "testimonial": TestimonialDemo,
  "timeline": TimelineDemo,
  "stepper": StepperDemo,
  "countdown": CountdownDemo,
  "rating": RatingDemo,
  "tag-input": TagInputDemo,
  "file-dropzone": FileDropzoneDemo,
  "notification-center": NotificationCenterDemo,
  "marquee": MarqueeDemo,
  "glitch-text": GlitchTextDemo,
  "hero-banner": HeroBannerDemo,
  "speedometer": SpeedometerDemo,
  "weapon-wheel": WeaponWheelDemo,
  "radio-dial": RadioDialDemo,
  "mission-card": MissionCardDemo,
  "ammo-counter": AmmoCounterDemo,
  "hit-marker": HitMarkerDemo,
  "achievement-toast": AchievementToastDemo,
  "loading-screen": LoadingScreenDemo,
  "stat-sheet": StatSheetDemo,
  "dialogue-subtitles": DialogueSubtitlesDemo,
  "inventory-grid": InventoryGridDemo,
  "waypoint-pin": WaypointPinDemo,
  "cutscene-letterbox": CutsceneLetterboxDemo,
  "vitals": VitalsDemo,
}

export function Example({ slug }: { slug: string }) {
  const Demo = examples[slug]
  return Demo ? <Demo /> : null
}
