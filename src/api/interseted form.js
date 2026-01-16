export const intersetedForm = async (body) => {
  try {
    const response = await fetch(
      "https://development.vr-twins.com/api/user-forms",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(body),
      }
    );

    const res = await response.json();

    if (!response.ok) {
      console.log("SERVER ERROR:", res);

      throw new Error("Failed to submit form.");
    }

    return res;
  } catch (err) {
    throw err;
  }
};
