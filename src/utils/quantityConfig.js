export const quantityConfig = {
  length: {
  label: "Length",
  units: ["Feet", "Inch", "Yard"],
  operations: ["compare", "convert", "add", "subtract", "divide"]
 },
  weight: {
    label: "Weight",
    units: ["gram", "kilogram", "milligram"],
    operations: ["compare", "convert", "add", "subtract", "divide"]
  },
  volume: {
    label: "Volume",
    units: ["liter", "milliliter"],
    operations: ["compare", "convert", "add", "subtract", "divide"]
  }, 
  temperature: {
    label: "Temperature",
    units: ["celsius", "fahrenheit", "kelvin"],
    operations: ["compare", "convert"]
  }
};