import { ToastContainer, ToastContainerProps } from 'react-toastify';
const Toaster = ({ position = 'top-right', autoClose = 5000, hideProgressBar = false, newestOnTop = true, closeOnClick = true, pauseOnHover = true, draggable = true, theme = 'light' }: ToastContainerProps) => {
  return (
    <ToastContainer
      position={position}
      autoClose={autoClose}
      hideProgressBar={hideProgressBar}
      newestOnTop={newestOnTop}
      closeOnClick={closeOnClick}
      pauseOnHover={pauseOnHover}
      draggable={draggable}
      theme={theme}
    />
  );
};

export default Toaster;