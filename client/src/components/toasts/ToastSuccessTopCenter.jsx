import { Bounce, toast } from "react-toastify";

export function ToastSuccessTopCenter(message) {
    console.log("ТОСТ ВЫЗВАН:", message);

  return toast.success(message, {
    position: "top-center",
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: false,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "dark",
    transition: Bounce,
  });
}

export function ToastFailTopCenter(message) {
    console.log("ТОСТ ВЫЗВАН:", message);

  return toast.error(message, {
    position: "top-center",
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: false,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "dark",
    transition: Bounce,
  });
}
