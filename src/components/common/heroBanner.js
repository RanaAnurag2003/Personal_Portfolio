// Shared height for the dark photo banners at the top of the About page and the
// industry pages, so those headers are the same height at every screen size.
// The values are the About banner's natural heights (content plus its original
// padding); each banner centres its content inside. These are minimums: from
// sm up every current banner's content fits, so they come out equal. On phones
// an industry page's longer copy grows its banner instead of being cut off.
export const HERO_BANNER_HEIGHT =
  "min-h-[371px] sm:min-h-[464px] lg:min-h-[540px] xl:min-h-[613px]";
