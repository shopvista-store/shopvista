export interface Country {
  code: string;
  name: string;
  dial: string;
  flag: string;
}

export const defaultCountry: Country = {
  code: "US",
  name: "United States",
  dial: "+1",
  flag: "🇺🇸",
};
