import { useRef, useEffect, useState } from "react";
import { Loader, X } from "lucide-react";

export const DialogContext = ({
  Icon,
  title,
  showDialog,
  onSubmit,
  onClose,
  children,
  submitText = "Submit",
  submitColor = "blue",
  isLoading = false,
  closeOnOutsideClick = false,
  width = 'max-w-md'
}) => {
  const dialogRef = useRef(null);
  const [isVisible, setIsVisible] = useState(showDialog);

  const handleClose = () => {
    setIsVisible(false);
    onClose();
  };

  const handleSubmit = () => {
    onSubmit();
  };

  useEffect(() => {
    setIsVisible(showDialog);
  }, [showDialog]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (closeOnOutsideClick &&
        dialogRef.current &&
        !dialogRef.current.contains(event.target)) {
        handleClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [closeOnOutsideClick]);

  if (!isVisible) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm h-screen z-40" />

      {/* Dialog - Fixed centering */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-auto">
        <div
          ref={dialogRef}
          className={`w-full ${width} bg-white dark:bg-gray-900 text-black dark:text-white rounded-2xl border border-gray-200 dark:border-gray-700 shadow-2xl overflow-auto scrollEditclass max-h-full`}
        >
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              {title && (
                <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                  {Icon && (
                    <span className={`p-2 rounded-full bg-purple-100 dark:bg-purple-900/50 text-${submitColor}-500 dark:text-${submitColor}-700`}>
                      <Icon size={18} />
                    </span>
                  )}
                  {title}
                </h2>
              )}
              <button
                onClick={handleClose}
                className="p-1.5 rounded-full bg-gray-300 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mb-6">
              {children}
            </div>

            <div className="flex gap-3 justify-end">
              <button
                onClick={handleClose}
                className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300  bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-800 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                className={`px-4 py-2 text-sm font-medium dark:text-white cursor-pointer bg-${submitColor}-500 hover:bg-${submitColor}-700 dark:bg-${submitColor}-hover  rounded-lg transition-colors flex items-center justify-center min-w-[100px]`}
                onClick={handleSubmit}
                disabled={isLoading}
              >
                {isLoading ? (
                  <Loader className="animate-spin" size={18} />
                ) : (
                  submitText
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};


export const DialogContextSimple = ({
    showDialog,
    onClose,
    children,
    title,
    closeOnOutsideClick = false,
  width = 'max-w-md'
}) => {
    const dialogRef = useRef(null);
    const [isVisible, setIsVisible] = useState(showDialog);

    const handleClose = () => {
        setIsVisible(false);
        onClose();
    };

    useEffect(() => {
        setIsVisible(showDialog);
    }, [showDialog]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (closeOnOutsideClick &&
                dialogRef.current &&
                !dialogRef.current.contains(event.target)) {
                handleClose();
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [closeOnOutsideClick]);

    if (!isVisible) return null;

    return (
        <>
            {/* Backdrop */}
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm h-screen z-50" />

            {/* Dialog - Fixed centering */}
            <div className="fixed inset-0 z-50 flex items-center p-4 justify-center overflow-auto">
                <div
                    ref={dialogRef}
                    className={`w-full ${width}  min-h-96 bg-white dark:bg-gray-900 text-black dark:text-white rounded-2xl border border-gray-200 dark:border-gray-700 shadow-2xl overflow-auto scrollEditclass max-h-full`}
                >
                    <div className=" p-4">
                        <div className="flex items-center justify-end">
                            <button
                                onClick={handleClose}
                                className="absolute z-10 p-1.5 -mr-8 -mt-8 rounded-full bg-gray-100 hover:bg-gray-200 dark:hover:bg-gray-800  dark:bg-gray-700 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <div className="p-2">
                          {title && <div className="text-xl mb-2 font-bold">{title}</div>}
                            {children}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};
