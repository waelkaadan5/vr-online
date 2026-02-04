import LocationFieldsSelect from "./LocationFieldsSelect";

import { FormProvider, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { intersetedForm } from "../../api/interseted form";
import { useTranslation } from "react-i18next";
import useUnitStore from "../../stores/useUnitStore";

export default function Form({ handleClose }) {
  const methods = useForm();
  const { t, i18n } = useTranslation("translation", { keyPrefix: "Form" });

  const unit = useUnitStore((state) => state.unit);

  const isAr = i18n.language == "ar";
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = methods;

  const onSubmit = async (data) => {
    toast.dismiss();

    await toast
      .promise(() => intersetedForm(data), {
        pending: t("submitting"),
        success: t("success"),
        error: t("error"),
      })
      .finally(handleClose);
  };

  return (
    <div
      className={`fixed ${isAr ? "[direction:rtl]" : ""} top-0 left-0 w-full h-screen h-svh bg-black/60 z-300 fullscreen`}
    >
      <div className="bg-dark-blue border-light-blue lg:pt-10 py-8 mobile-view:py-4 px-10 rounded-lg text-white absolute top-1/2 left-1/2 -translate-1/2 lg:min-w-150 mobile-view:min-w-[50%] min-w-[50%] max-h-[95vh] overflow-auto max-lg:landscape:max-h-screen max-lg:landscape:w-screen mobile-view:w-[80%] mobile-view:max-h-[95%] mobile-view:h-auto max-lg:landscape:h-screen">
        <img
          src="/imgs/logo.png"
          alt="Logo"
          className="mb-4 mx-auto lg:max-w-100 mobile-view:max-w-80 max-w-80 mobile-view:hidden"
        />
        <h2 className="lg:text-lg mobile-view:text-base w-fit -mt-4 mobile-view:mt-0 mx-auto mb-4 mobile-view:mb-3">
          {t("signup")}
        </h2>

        <button
          onClick={handleClose}
          className="absolute top-5 right-5 transition-transform hover:scale-90 hover:rotate-180 duration-300 ease-in-out cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 200 200"
            fill="none"
          >
            <path
              d="M113.268 100.003L150.378 62.8937C152.139 61.1356 153.129 58.7499 153.132 56.2614C153.134 53.7728 152.147 51.3854 150.389 49.6242C148.631 47.863 146.245 46.8723 143.757 46.8701C141.268 46.8679 138.881 47.8544 137.12 49.6125L100.01 86.7218L62.901 49.6125C61.1398 47.8513 58.7511 46.8618 56.2604 46.8618C53.7697 46.8618 51.381 47.8513 49.6198 49.6125C47.8586 51.3737 46.8691 53.7624 46.8691 56.2531C46.8691 58.7438 47.8586 61.1325 49.6198 62.8937L86.7292 100.003L49.6198 137.112C47.8586 138.874 46.8691 141.262 46.8691 143.753C46.8691 146.244 47.8586 148.632 49.6198 150.394C51.381 152.155 53.7697 153.144 56.2604 153.144C58.7511 153.144 61.1398 152.155 62.901 150.394L100.01 113.284L137.12 150.394C138.881 152.155 141.27 153.144 143.76 153.144C146.251 153.144 148.64 152.155 150.401 150.394C152.162 148.632 153.152 146.244 153.152 143.753C153.152 141.262 152.162 138.874 150.401 137.112L113.268 100.003Z"
              fill="white"
            />
          </svg>
        </button>
        <FormProvider {...methods}>
          <form
            className="gap-6 mobile-view:gap-y-4 interseted-form mobile-view:grid-[0.5fr_0.5fr]! mobile-view:justify-between max-lg:justify-between grid grid-cols-1 grid-rows-1 relative"
            onSubmit={handleSubmit(onSubmit)}
          >
            <label className="block space-y-0.5">
              <span className="block mobile-view:text-xs">
                {t("firstName")}
              </span>
              <input
                {...register("first_name", {
                  required: t("firstName-required"),
                  validate: (value) =>
                    value.trim().length > 0 || t("firstName-empty"),
                })}
                className="form-input"
                type="text"
              />

              {errors?.first_name && (
                <span className="text-sm text-red-500">
                  {errors?.first_name?.message}
                </span>
              )}
            </label>

            <label className="block space-y-0.5">
              <span className="block mobile-view:text-xs">{t("lastName")}</span>
              <input
                {...register("last_name", {
                  required: t("lastName-required"),

                  validate: (value) =>
                    value.trim().length > 0 || t("lastName-empty"),
                })}
                className="form-input"
                type="text"
              />

              {errors?.last_name && (
                <span className="text-sm text-red-500">
                  {errors?.last_name?.message}
                </span>
              )}
            </label>

            <label className="block space-y-0.5">
              <span className="block mobile-view:text-xs">{t("phone")}</span>
              <input
                {...register("phone_number", {
                  required: t("phone-required"),

                  validate: (value) =>
                    value.trim().length > 0 || t("phone-empty"),
                })}
                className="form-input"
                type="number"
              />

              {errors?.phone_number && (
                <span className="text-sm text-red-500">
                  {errors?.phone_number?.message}
                </span>
              )}
            </label>

            <LocationFieldsSelect t={t} isAr={isAr} />

            <label className="block space-y-0.5">
              <span className="block mobile-view:text-xs">{t("unitId")}</span>
              <input
                className="form-input read-only:opacity-55 cursor-not-allowed"
                type="text"
                readOnly
                value={unit?.unit_no || t("select-unit")}
              />

              <input
                {...register("unit_id", {
                  required: t("unitName-required"),
                  validate: (value) =>
                    value.trim().length > 0 || t("unitName-empty"),
                })}
                className="form-input read-only:opacity-55 cursor-not-allowed"
                type="hidden"
                readOnly
                value={unit?.id}
              />

              {errors?.unit_id && (
                <span className="text-sm text-red-500">
                  {errors?.unit_id?.message}
                </span>
              )}
            </label>

            <div className="my-4 mobile-view:my-1 relative col-span-full">
              <button
                type="submit"
                className={`bg-linear-to-r from-cyan-500 to-sky-700 px-9 cursor-pointer hover:opacity-70 transition-opacity duration-300 active:opacity-70 rounded-lg py-3 mx-auto sticky mobile-view:py-1.5 mobile-view:px-4.5 lg:bottom-8 mobile-view:bottom-auto ${isAr ? "right-1/2 translate-x-1/2" : "left-1/2 -translate-x-1/2"}  mobile-view:text-sm`}
              >
                {t("submit")}
              </button>
            </div>
          </form>
        </FormProvider>
      </div>
    </div>
  );
}
