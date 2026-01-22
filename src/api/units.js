export const getProjectUnits = async () => {
  try {
    console.log("refetched");
    const data = await fetch("https://development.vr-twins.com/api/units");

    if (!data.ok) throw new Error("Failed to fetch units.");

    const units = await data.json();

    return {
      success: true,
      units: units?.data?.data,
    };
  } catch (err) {
    return {
      success: false,
      error: err.message,
    };
  }
};

export const getUnitById = async (id) => {
  try {
    const data = await fetch(
      `https://development.vr-twins.com/api/units/${id}`,
    );

    console.log("data from api:", data);

    if (!data.ok) throw new Error("Failed to fetch units.");

    const unit = await data.json();

    return {
      success: true,
      unit: unit?.data,
    };
  } catch (err) {
    return {
      success: false,
      error: err.message,
    };
  }
};
