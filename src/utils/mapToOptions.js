export const mapToOptions = (arr) =>
  arr.map((item) => ({
    value: item.name,
    label: item.name,
    code: item.isoCode,
  }));
