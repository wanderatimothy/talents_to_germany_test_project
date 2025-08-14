import Swal from "sweetalert2";

const toastr = Swal.mixin({
  toast: true,
  position: "top-end",
  showConfirmButton: false,
  timer: 2000,
  timerProgressBar: true,
  didOpen: (toast) => {
    toast.addEventListener("mouseenter", Swal.stopTimer);
    toast.addEventListener("mouseleave", Swal.resumeTimer);
  },
});

export default {
  success: (message: string) => {
    return toastr.fire({
      icon: "success",
      title: message,
    });
  },
  error: (message: string) => {
    return toastr.fire({
      icon: "error",
      title: message,
    });
  },
}