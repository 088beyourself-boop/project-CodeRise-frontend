import iziToast, { type IziToastSettings } from 'izitoast';

let isToastVisible = false;

function showSingleToast(
  type: 'error' | 'success',
  title: string,
  message: string,
) {
  if (typeof window === 'undefined') return;

  if (isToastVisible && !document.querySelector('.iziToast')) {
    isToastVisible = false;
  }

  if (isToastVisible) return;

  isToastVisible = true;

  const isError = type === 'error';

  const options: IziToastSettings = {
    title,
    message,
    position: 'topRight',
    timeout: 3500,
    icon: '',
    close: true,
    progressBar: false,
    class: isError
      ? 'custom-toast custom-toast--error'
      : 'custom-toast custom-toast--success',
    transitionIn: 'fadeInLeft',
    transitionOut: 'fadeOutRight',
    onClosed: () => {
      isToastVisible = false;
    },
  };

  if (isError) {
    iziToast.error(options);
  } else {
    iziToast.success(options);
  }
}

export function showErrorToast(message: string) {
  showSingleToast('error', 'Помилка', message);
}

export function showSuccessToast(message: string) {
  showSingleToast('success', 'Успішно', message);
}
